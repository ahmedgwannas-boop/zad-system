
function register(req, res) {
    res.json({ message: 'register' });
}

function login(req, res) {
    res.json({ message: 'login' });
}

module.exports = { register, login };