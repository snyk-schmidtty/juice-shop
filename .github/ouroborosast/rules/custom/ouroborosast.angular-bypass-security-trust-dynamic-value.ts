import { Component } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

@Component({ selector: 'app-demo', template: '' })
export class DemoComponent {
  searchValue: any
  constructor (private sanitizer: DomSanitizer, private route: any, private feedbackService: any) {}

  vulnQuery () {
    let queryParam: string = this.route.snapshot.queryParams.q
    queryParam = queryParam.trim()
    // ruleid: ouroborosast.angular-bypass-security-trust-dynamic-value
    this.searchValue = this.sanitizer.bypassSecurityTrustHtml(queryParam)
  }

  vulnFeedback () {
    this.feedbackService.find().subscribe((feedbacks: any[]) => {
      for (const feedback of feedbacks) {
        // ruleid: ouroborosast.angular-bypass-security-trust-dynamic-value
        feedback.comment = this.sanitizer.bypassSecurityTrustHtml(feedback.comment)
      }
    })
  }

  vulnUrl (u: string) {
    // ruleid: ouroborosast.angular-bypass-security-trust-dynamic-value
    return this.sanitizer.bypassSecurityTrustResourceUrl(u)
  }

  safeLiteral () {
    // ok: ouroborosast.angular-bypass-security-trust-dynamic-value
    return this.sanitizer.bypassSecurityTrustHtml('<b>static</b>')
  }

  safeSanitized (input: string) {
    // ok: ouroborosast.angular-bypass-security-trust-dynamic-value
    return this.sanitizer.bypassSecurityTrustHtml(DOMPurify.sanitize(input))
  }

  safeNoBypass (input: string) {
    // ok: ouroborosast.angular-bypass-security-trust-dynamic-value
    this.searchValue = this.sanitizer.sanitize(1, input)
  }
}
