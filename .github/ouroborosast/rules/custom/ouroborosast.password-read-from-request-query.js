function a (req, res) {
  // ruleid: ouroborosast.password-read-from-request-query
  const password = req.query.password
  return password
}

function b () {
  return ({ query, headers }, res, next) => {
    // ruleid: ouroborosast.password-read-from-request-query
    const currentPassword = query.current
    // ruleid: ouroborosast.password-read-from-request-query
    const newPassword = query.new
    next(currentPassword, newPassword)
  }
}

function c (req) {
  // ruleid: ouroborosast.password-read-from-request-query
  return login(req.query.pwd)
}

function d (req, res) {
  // ok: ouroborosast.password-read-from-request-query
  const password = req.body.password
  return password
}

function e (req, res) {
  // ok: ouroborosast.password-read-from-request-query
  const page = req.query.page
  return page
}

function f ({ query }) {
  // ok: ouroborosast.password-read-from-request-query
  const name = query.name
  return name
}
