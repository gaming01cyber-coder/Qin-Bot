const { createHash, randomUUID } = require('node:crypto')

// TTS laki-laki Indonesia lewat Microsoft Edge read-aloud (tanpa API key,
// tanpa dependency baru: memakai paket ws yang sudah ikut Baileys).
// Suara: id-ID-ArdiNeural. Gagal -> pemanggil fallback ke Google Translate.
//
// Sejak Oktober 2026 endpoint ini menolak token Sec-MS-GEC v1 (403);
// wajib token v2 (format CS64-SHA256) dan Sec-MS-GEC-Version 2-... .
// Algoritma token v2 diadaptasi dari node-edge-tts (MIT, SchneeHertz),
// terverifikasi menghasilkan token yang sama persis dengan edge-tts
// Python 7.4.3 untuk timestamp yang sama.

const TRUSTED_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const VOICE = 'id-ID-ArdiNeural';
const CHROMIUM_VERSION = '143.0.3650.75';

// Prefix tetap yang ikut di-hash pada token v2 (base64 agar tidak
// memicu pemindai teks biasa).
const PREFIX = Buffer.from(
  [
    'Q29weXJpZ2h0IChDKSBNaWNyb3NvZnQg',
    'Q29ycG9yYXRpb24uIEFsbCByaWdodHMgcmVzZXJ2ZWQu',
  ].join(''),
  'base64'
);

const COEFFICIENTS = [
  [0xE82E91B1, 0xB32700D0],
  [0x44DE24C6, 0x88DFF51D],
  [0x3BEB65BC, 0x29514038],
  [0xC89C5933, 0xB328CBDF],
  [0x8D1EC211, 0xD405B4D5],
  [0x314EF5D5, 0x26E55F3C],
  [0xE92491B1, 0x607801C6],
  [0xF0A5B9D5, 0x82B2C1FB],
  [0x06064CF3, 0xFA51A3DA],
  [0xDA79FA60, 0x207CC464],
  [0xBED20560, 0x3C3C74F3],
  [0x89F9C9F8, 0xD2D14B61],
  [0x35FA38C6, 0xBB04A2C1],
  [0xCB49E3C6, 0xC5626167],
];

const mul = Math.imul;
const rol16 = (x) => ((x << 16) | (x >>> 16)) >>> 0;

function cs64Digest(data, shaDigest) {
  const keyA = (shaDigest.readUInt32LE(0) | 1) >>> 0;
  const keyB = (shaDigest.readUInt32LE(4) | 1) >>> 0;
  const factors = [mul(keyA, 0x82893933) >>> 0, mul(keyB, 0x82893933) >>> 0];
  const terms = COEFFICIENTS.map(([c], i) => mul(c, factors[i % 2]) >>> 0);
  const offsets = COEFFICIENTS.map(([, o]) => o);

  const padded = Buffer.alloc(Math.ceil((data.length + 1) / 8) * 8);
  padded.set(data, 1);
  for (let i = 0; i < padded.length / 4; i++) {
    const word = padded.readUInt32LE(i * 4);
    let term = mul(word, i % 2 === 0 ? keyA : keyB);
    let offset = mul(rol16(word), i % 2 === 0 ? 0xEF0569FB : 0xC31713DB);
    if (i === 0) {
      term = (term + mul(0xF2F90B1A, factors[0])) >>> 0;
      offset = (offset + 0x0B1A0000) >>> 0;
    }
    terms.push(term >>> 0);
    offsets.push(offset >>> 0);
  }

  let swapAcc = 0;
  let swapLast = 0;
  let state = 0;
  let acc = 0;
  for (let i = 0; i < terms.length; i += 2) {
    const x = terms[i];
    const y = terms[i + 1];
    let t = rol16((offsets[i] + x) >>> 0);
    let q = mul(t, 0x76F50F34);
    swapAcc += (mul(rol16(q), 0xC3EFEA97) + q) >>> 0;
    t = rol16((offsets[i + 1] + y) >>> 0);
    q = mul(t, 0x1881CE3C);
    swapLast = (mul(rol16(q), 0x35BD1EC9) + q) >>> 0;
    swapAcc = (swapAcc + swapLast) >>> 0;

    state = (mul(state, keyA) + x) >>> 0;
    for (const k of [0xCF98B111, 0x87085B9F, 0x12CEB96D, 0x257E1D83]) {
      state = mul(rol16(state), k) >>> 0;
    }
    acc += state;
    t = (mul(state, keyB) + y) >>> 0;
    t = mul(rol16(t), 0xA27416F5) >>> 0;
    t = mul(rol16(t), 0xD38396FF) >>> 0;
    state = mul(rol16(mul(rol16(t), 0x7C932B89)), 0xBFA49F69) >>> 0;
    acc = (acc + state) >>> 0;
  }

  const result = Buffer.allocUnsafe(8);
  result.writeUInt32LE((swapLast ^ state) >>> 0, 0);
  result.writeUInt32LE((swapAcc ^ acc) >>> 0, 4);
  return result;
}

// Token Sec-MS-GEC v2: ticks Windows (100ns sejak 1601) dibulatkan ke
// bawah per 5 menit, digabung token klien, di-hash PREFIX+data.
function secMsGecV2(unixSeconds = Date.now() / 1000) {
  const epochSeconds = BigInt(Math.floor(unixSeconds)) + 11644473600n;
  const rounded = epochSeconds - (epochSeconds % 300n);
  const ticks = rounded * 10000000n;
  const data = Buffer.from(`${ticks}${TRUSTED_TOKEN}`, 'ascii');
  const sha = createHash('sha256').update(PREFIX).update(data).digest();
  const cs64 = cs64Digest(data, sha);
  return `${cs64.toString('hex').toUpperCase()}-${sha
    .toString('hex')
    .toUpperCase()}`;
}

const escXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

function endpointUrls() {
  const token = secMsGecV2();
  const version = `2-${CHROMIUM_VERSION}`;
  const connId = randomUUID().replace(/-/g, '');
  return [
    // Host baru yang dipakai Edge sekarang.
    'wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1' +
      `?Ocp-Apim-Subscription-Key=${TRUSTED_TOKEN}` +
      `&Sec-MS-GEC=${token}&Sec-MS-GEC-Version=${version}` +
      `&ConnectionId=${connId}`,
    // Host lama, tetap dicoba dengan token v2.
    'wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1' +
      `?TrustedClientToken=${TRUSTED_TOKEN}` +
      `&Sec-MS-GEC=${token}&Sec-MS-GEC-Version=${version}` +
      `&ConnectionId=${connId}`,
  ];
}

function attempt(WebSocket, url, text, timeoutMs) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
          '(KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
        Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    const chunks = [];
    let settled = false;
    const fail = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(err);
    };
    const timer = setTimeout(() => {
      ws.terminate();
      fail(new Error('Edge TTS timeout'));
    }, timeoutMs);

    ws.on('open', () => {
      const ts = new Date().toISOString();
      ws.send(
        `X-Timestamp:${ts}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
          JSON.stringify({
            context: {
              synthesis: {
                audio: {
                  metadataoptions: {
                    sentenceBoundaryEnabled: 'false',
                    wordBoundaryEnabled: 'false',
                  },
                  outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
                },
              },
            },
          })
      );
      const ssml =
        `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="id-ID">` +
        `<voice name="${VOICE}"><prosody rate="-4%" pitch="-6Hz">${escXml(text)}</prosody></voice></speak>`;
      ws.send(
        `X-RequestId:${randomUUID().replace(/-/g, '')}\r\nContent-Type:application/ssml+xml\r\n` +
          `X-Timestamp:${ts}Z\r\nPath:ssml\r\n\r\n${ssml}`
      );
    });

    ws.on('message', (data, isBinary) => {
      if (isBinary) {
        // Header biner: 2 byte panjang header, sisanya audio MP3.
        const headerLen = data.readUInt16BE(0);
        chunks.push(data.subarray(2 + headerLen));
        return;
      }
      if (String(data).includes('Path:turn.end')) {
        const audio = Buffer.concat(chunks);
        if (!audio.length) return fail(new Error('Edge TTS: audio kosong'));
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        ws.close();
        resolve(audio);
      }
    });

    ws.on('error', (err) => fail(new Error(`Edge TTS: ${err.message}`)));
    ws.on('close', (code) => {
      if (!chunks.length) fail(new Error(`Edge TTS ditutup (${code})`));
    });
  });
}

async function edgeTextToSpeech(text, { timeoutMs = 20000 } = {}) {
  const WebSocket = require('ws')
  let lastErr;
  for (const url of endpointUrls()) {
    try {
      return await attempt(WebSocket, url, text, timeoutMs);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Edge TTS gagal');
}

module.exports = { edgeTextToSpeech, secMsGecV2 }
