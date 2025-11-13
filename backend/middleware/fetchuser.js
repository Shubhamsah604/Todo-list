const jwt = require('jsonwebtoken');
const JWT_secret = 'Shubham@sah/44';


const fetchuser = (req, res, next) => {
    const token = req.header('auth-token');
    if (!token) {
        res.status(401).send({ err: 'Please authenticate by valid token' })
    }

    try {
        const data = jwt.verify(token, JWT_secret);
        req.user = data.user;
        next();
    } catch (error) {
        res.status(401).send({ err: 'Please authenticate by valid token' })
    }
}
module.exports = fetchuser;