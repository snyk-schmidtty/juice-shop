const jws = require('jws')
const other = require('other')

// ruleid: ouroborosast.jws-verify-without-algorithm-restriction
exports.verify = (token) => jws.verify(token, publicKey)

function check(token) {
  // ruleid: ouroborosast.jws-verify-without-algorithm-restriction
  return jws.verify(token, publicKey)
}

function check2(token) {
  // ruleid: ouroborosast.jws-verify-without-algorithm-restriction
  return jws.verify(token, jws.decode(token).header.alg, publicKey)
}

function safe1(token) {
  // ok: ouroborosast.jws-verify-without-algorithm-restriction
  return jws.verify(token, 'RS256', publicKey)
}

function safe2(token) {
  // ok: ouroborosast.jws-verify-without-algorithm-restriction
  return other.verify(token, publicKey)
}
