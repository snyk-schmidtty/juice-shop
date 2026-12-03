import { CookieService } from 'ngx-cookie-service'

class Example {
  constructor (private cookieService: CookieService) {}

  login (authentication: any, expires: Date) {
    // ruleid: ouroborosast.auth-token-in-js-accessible-storage
    localStorage.setItem('token', authentication.token)
    // ruleid: ouroborosast.auth-token-in-js-accessible-storage
    this.cookieService.set('token', authentication.token, expires, '/')
  }

  other (jwt: string) {
    // ruleid: ouroborosast.auth-token-in-js-accessible-storage
    sessionStorage.setItem('authToken', jwt)
    // ruleid: ouroborosast.auth-token-in-js-accessible-storage
    this.cookieService.set('session_id', jwt)
  }

  safe (authentication: any, expires: Date) {
    // ok: ouroborosast.auth-token-in-js-accessible-storage
    localStorage.setItem('language', 'en')
    // ok: ouroborosast.auth-token-in-js-accessible-storage
    this.cookieService.set('theme', 'dark', expires, '/')
    // ok: ouroborosast.auth-token-in-js-accessible-storage
    this.cookieService.set('token', authentication.token, expires, '/', undefined, true, 'Strict')
    // ok: ouroborosast.auth-token-in-js-accessible-storage
    sessionStorage.setItem('bid', authentication.bid.toString())
  }
}
