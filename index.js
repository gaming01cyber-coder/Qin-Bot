const connect = require('./core/connection')
const { handleMessage } = require('./core/handler')

console.log('Starting Qin-Bot...')
connect(handleMessage).catch(e => console.log('[FATAL]', e))
