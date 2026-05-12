
// Register Validation
const validateRegister = (data) => {
    if (!data.name || !data.email || !data.password || !data.role) {
        return 'Name,Email,password and role filed are missing';
    };
    return null;
}

// Login validation
const validateLogin = (data) => {
    if (!data.email || !data.password) {
        return "Invalid Credentials";
    }
    return null;
}

module.exports = {
    validateRegister,
    validateLogin
}