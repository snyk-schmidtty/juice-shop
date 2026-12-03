declare const profile: any
declare const form: any
declare const userService: any
declare const crypto: any

function bad1 () {
  // ruleid: ouroborosast.predictable-derived-password
  userService.login({ email: profile.email, password: btoa(profile.email.split('').reverse().join('')), oauth: true })
}

function bad2 () {
  const pw = btoa(profile.email.split('').reverse().join(''))
  // ruleid: ouroborosast.predictable-derived-password
  userService.save({ email: profile.email, password: pw, passwordRepeat: pw })
}

function ok1 () {
  // ok: ouroborosast.predictable-derived-password
  userService.login({ email: form.email, password: form.password })
}

function ok2 () {
  const pw = crypto.randomUUID()
  // ok: ouroborosast.predictable-derived-password
  userService.save({ email: profile.email, password: pw, passwordRepeat: pw })
}
