// ruleid: ouroborosast.sensitive-data-in-get-query-string
this.http.get(this.hostServer + '/rest/user/change-password?current=' + passwords.current + '&new=' + passwords.new)

// ruleid: ouroborosast.sensitive-data-in-get-query-string
axios.get(`/api/login?user=${user}&password=${password}`)

// ruleid: ouroborosast.sensitive-data-in-get-query-string
fetch('/api/login?username=' + user + '&password=' + pw)

// ok: ouroborosast.sensitive-data-in-get-query-string
this.http.post(this.hostServer + '/rest/user/change-password', { current: passwords.current, new: passwords.new })

// ok: ouroborosast.sensitive-data-in-get-query-string
this.http.get(this.hostServer + '/rest/products/search?q=' + criteria)

// ok: ouroborosast.sensitive-data-in-get-query-string
this.http.get(this.hostServer + '/rest/user/whoami')

// ok: ouroborosast.sensitive-data-in-get-query-string
fetch('/api/items?page=' + page)
