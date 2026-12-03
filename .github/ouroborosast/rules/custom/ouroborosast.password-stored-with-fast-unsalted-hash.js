const bcrypt = require('bcrypt')

const userModel = {
  password: {
    set (clearTextPassword) {
      // ruleid: ouroborosast.password-stored-with-fast-unsalted-hash
      this.setDataValue('password', insecurity.hash(clearTextPassword))
    }
  }
}

const other = {
  passwd: {
    set (value) {
      // ruleid: ouroborosast.password-stored-with-fast-unsalted-hash
      this.setDataValue('passwd', md5(value))
    }
  }
}

const safe = {
  password: {
    set (clearTextPassword) {
      // ok: ouroborosast.password-stored-with-fast-unsalted-hash
      this.setDataValue('password', bcrypt.hashSync(clearTextPassword, 12))
    }
  },
  email: {
    set (email) {
      // ok: ouroborosast.password-stored-with-fast-unsalted-hash
      this.setDataValue('email', insecurity.hash(email))
    }
  },
  pwd: {
    set (value) {
      // ok: ouroborosast.password-stored-with-fast-unsalted-hash
      this.setDataValue('pwd', argon2.hashSync(value))
    }
  }
}
