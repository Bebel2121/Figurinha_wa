const {
 default: makeWASocket,
 useMultiFileAuthState,
 DisconnectReason
} = require('@whiskeysockets/baileys')

const pino = require('pino')
const fs = require('fs')

async function startBot() {

 const { state, saveCreds } =
 await useMultiFileAuthState('session')

 const sock = makeWASocket({
   logger: pino({ level: 'silent' }),
   auth: state
 })

 sock.ev.on('creds.update', saveCreds)

 sock.ev.on('messages.upsert', async ({ messages }) => {

   const msg = messages[0]

   if (!msg.message) return

   const text =
   msg.message.conversation || ''

   if (text === '!ping') {
     await sock.sendMessage(
       msg.key.remoteJid,
       { text: 'Bot online 🚀' }
     )
   }

 })

}

startBot()