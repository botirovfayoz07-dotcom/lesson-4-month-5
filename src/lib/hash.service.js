const { compare, hash } = require("bcrypt");

module.exports = {
    hashPassword: (password) => hash(password, 10),
    comparePassword: (password, hashpassword) => compare(password, hashpassword)
}