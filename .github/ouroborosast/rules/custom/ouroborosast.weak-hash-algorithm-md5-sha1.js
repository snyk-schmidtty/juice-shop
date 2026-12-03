const crypto = require('crypto')
const { createHash } = require('crypto')

// ruleid: ouroborosast.weak-hash-algorithm-md5-sha1
exports.hash = data => crypto.createHash('md5').update(data).digest('hex')

// ruleid: ouroborosast.weak-hash-algorithm-md5-sha1
const h2 = createHash('sha1').update('x').digest('hex')

function legacy (pw) {
  // ruleid: ouroborosast.weak-hash-algorithm-md5-sha1
  return crypto.createHash("MD5").update(pw).digest('hex')
}

// ok: ouroborosast.weak-hash-algorithm-md5-sha1
exports.strong = data => crypto.createHash('sha256').update(data).digest('hex')

// ok: ouroborosast.weak-hash-algorithm-md5-sha1
const h4 = createHash('sha512').update('x').digest('hex')
