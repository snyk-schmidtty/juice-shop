declare const DOMPurify: any
declare const service: any
declare function escapeHtml(s: string): string

function vulnerableSubscribe () {
  service.dataExport({}).subscribe((data: any) => {
    // ruleid: ouroborosast.dom-xss-document-write-http-response
    window.open('', '_blank', 'width=500')!.document.write(data.userData)
  }, (error: any) => {
    console.log(error)
  })
}

function vulnerableDirect () {
  service.get().subscribe((res: any) => {
    // ruleid: ouroborosast.dom-xss-document-write-http-response
    document.write(res.body)
  })
}

function vulnerablePromise () {
  fetch('/export').then((r: any) => r.text()).then((html) => {
    const w = window.open('')
    // ruleid: ouroborosast.dom-xss-document-write-http-response
    w.document.write(html)
  })
}

function safeSanitized () {
  service.dataExport({}).subscribe((data: any) => {
    // ok: ouroborosast.dom-xss-document-write-http-response
    window.open('', '_blank')!.document.write(DOMPurify.sanitize(data.userData))
  })
}

function safeLiteral () {
  service.dataExport({}).subscribe((data: any) => {
    console.log(data)
    // ok: ouroborosast.dom-xss-document-write-http-response
    window.open('', '_blank')!.document.write('<p>Export complete</p>')
  })
}

function safeEscaped () {
  service.get().subscribe((data: any) => {
    // ok: ouroborosast.dom-xss-document-write-http-response
    document.write(escapeHtml(data.name))
  })
}
