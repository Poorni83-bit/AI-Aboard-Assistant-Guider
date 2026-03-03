module.exports = function validateInput(data) {
    if (!data.email || !data.password) {
        return { valid: false, msg: 'Email and password are required' };
    }
    return { valid: true };
};
