const download = require('download')
const fs = require('fs')

exports.downloadToFile = async (url, dest) => {
  // ruleid: ouroborosast.ssrf-download-library-unvalidated-url
  return download(url).then(data => {
    fs.writeFileSync(dest, data)
  })
}

function handler (req, res) {
  // ruleid: ouroborosast.ssrf-download-library-unvalidated-url
  download(req.body.imageUrl).then(data => {
    fs.writeFileSync('/tmp/x.png', data)
  })
}

function handler2 (req, res) {
  const target = req.query.url
  // ruleid: ouroborosast.ssrf-download-library-unvalidated-url
  download(target).then(d => res.send(d))
}

exports.fetchLogo = async (name, dest) => {
  // ok: ouroborosast.ssrf-download-library-unvalidated-url
  return download('https://cdn.example.com/logo.png').then(data => {
    fs.writeFileSync(dest, data)
  })
}

function safeHandler (req, res) {
  const fixed = 'https://static.example.com/default.png'
  // ok: ouroborosast.ssrf-download-library-unvalidated-url
  download(fixed).then(data => res.send(data))
}
