'use strict'
const jwt = require ('jsonwebtoken');
const config = require ('../config.js');
const error = require ('../middleware/errors.js')
const secret = config.jwt.secret;
function assignToken (data) {
    return jwt.sign (data, secret);
}
function verifyToken (token) {
    return jwt.verify (token, secret);
}
const checkToken = {
    confirmToken: function (req, res, id) {
        const decode = decodeHeader (req);
        if(id === 0) {
            return;
        }
        if (id !== decode.AUTID) {
            throw error ("You don't have privileges to do this", 401);
        }
    }
}
function decodeHeader (req) {
    const auth = "Bearer " + (req.session.user.AUTTOKEN || '');
    const token = getToken (auth);
    const decode = verifyToken (token);
    req.userDecode = decode;
    return decode;
}
function getToken (authorization) {
    if (!authorization) {
        throw new Error ("Token not included");
    }
    if (authorization.indexOf ("Bearer") === -1) {
        throw new Error ("Invalid format");
    }
    let token = authorization.replace ("Bearer ", "");
    return token;
}
module.exports = {
    assignToken,
    checkToken
}