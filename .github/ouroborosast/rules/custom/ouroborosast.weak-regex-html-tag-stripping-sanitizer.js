// ruleid: ouroborosast.weak-regex-html-tag-stripping-sanitizer
exports.sanitizeLegacy = (input = '') => input.replace(/<(?:\w+)\W+?[\w]/gi, '')

function stripTags (value) {
  // ruleid: ouroborosast.weak-regex-html-tag-stripping-sanitizer
  return value.replace(/<[^>]*>/g, "")
}

function stripScript (value) {
  // ruleid: ouroborosast.weak-regex-html-tag-stripping-sanitizer
  return value.replace(/<\/?script>/gi, '')
}

function escapeAmp (value) {
  // ok: ouroborosast.weak-regex-html-tag-stripping-sanitizer
  return value.replace(/&/g, '&amp;')
}

function trimSpaces (value) {
  // ok: ouroborosast.weak-regex-html-tag-stripping-sanitizer
  return value.replace(/\s+/g, '')
}

function encodeLt (value) {
  // ok: ouroborosast.weak-regex-html-tag-stripping-sanitizer
  return value.replace(/</g, '&lt;')
}
