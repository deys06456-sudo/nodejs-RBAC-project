const bcrypt = require ('bcrypt');

// HASH PASSWORD
const hashPassword = async (password) => {
    return bcrypt.hash(password, 10);
};

// COMPARE PASSWORD
const comparePassword = async (password, hashPassword) => {
    return bcrypt.compare(password, hashPassword);
};

module.exports = {
    hashPassword,
    comparePassword
};