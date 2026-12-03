const express = require('express')
const cookieParser = require('cookie-parser')
const app = express()

// ruleid: ouroborosast.cookie-parser-hardcoded-secret
app.use(cookieParser('kekse'))

// ruleid: ouroborosast.cookie-parser-hardcoded-secret
app.use(cookieParser(['old-secret', process.env.NEW_SECRET]))

// ok: ouroborosast.cookie-parser-hardcoded-secret
app.use(cookieParser(process.env.COOKIE_SECRET))

const secret = loadSecretFromVault()
// ok: ouroborosast.cookie-parser-hardcoded-secret
app.use(cookieParser(secret))

// ok: ouroborosast.cookie-parser-hardcoded-secret
app.use(cookieParser())
