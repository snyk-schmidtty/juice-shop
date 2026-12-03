const config = require('config')
const svgCaptcha = require('svg-captcha')

app.get('/config', (req, res) => {
  // ruleid: ouroborosast.sensitive-data-exposed-in-response
  res.json({ config })
})

app.get('/config2', (req, res) => {
  // ruleid: ouroborosast.sensitive-data-exposed-in-response
  res.send(config)
})

function captchaVuln (req, res) {
  const captcha = svgCaptcha.create({ size: 5 })
  const body = { image: captcha.data, answer: captcha.text }
  // ruleid: ouroborosast.sensitive-data-exposed-in-response
  res.json(body)
}

app.get('/port', (req, res) => {
  // ok: ouroborosast.sensitive-data-exposed-in-response
  res.json({ port: config.get('server.port') })
})

app.get('/name', (req, res) => {
  // ok: ouroborosast.sensitive-data-exposed-in-response
  res.json({ name: config.application.name })
})

function captchaSafe (req, res) {
  const captcha = svgCaptcha.create({ size: 5 })
  saveAnswer(captcha.text)
  // ok: ouroborosast.sensitive-data-exposed-in-response
  res.json({ image: captcha.data })
}
