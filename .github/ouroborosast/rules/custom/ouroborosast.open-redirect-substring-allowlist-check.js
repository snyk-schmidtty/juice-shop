const redirectAllowlist = new Set(['https://github.com/bkimminich/juice-shop'])
const allowedList = ['https://trusted.example.com/']

exports.isRedirectAllowed = url => {
  let allowed = false
  for (const allowedUrl of redirectAllowlist) {
    // ruleid: ouroborosast.open-redirect-substring-allowlist-check
    allowed = allowed || url.includes(allowedUrl)
  }
  return allowed
}

function isSafeRedirect (target) {
  // ruleid: ouroborosast.open-redirect-substring-allowlist-check
  return allowedList.some(a => target.includes(a))
}

const validateRedirectUrl = (dest) => {
  for (const a of allowedList) {
    // ruleid: ouroborosast.open-redirect-substring-allowlist-check
    if (dest.indexOf(a) !== -1) return true
  }
  return false
}

// ok: ouroborosast.open-redirect-substring-allowlist-check
exports.isRedirectAllowedSafe = url => {
  return redirectAllowlist.has(url)
}

function isRedirectHostAllowed (target) {
  try {
    const u = new URL(target)
    return allowedList.some(a => new URL(a).host === u.host)
  } catch (e) {
    return false
  }
}

function userHasRole (user, allowedRoles) {
  for (const role of allowedRoles) {
    // ok: ouroborosast.open-redirect-substring-allowlist-check
    if (user.roles.includes(role)) return true
  }
  return false
}

function checkRedirectTarget (url) {
  // ok: ouroborosast.open-redirect-substring-allowlist-check
  return allowedList.includes(url)
}

function containsWord (text, word) {
  // ok: ouroborosast.open-redirect-substring-allowlist-check
  return text.includes(word)
}
