'use strict'
const auth = require ('../../authentication/authToken.js')
module.exports = function checkAuth () {
    function middleware (req, res, next) {
        let idKey = req.params.id;
        let token = auth.checkToken.confirmToken (req, res, parseInt (idKey));
        next ();
    }
    return middleware;
}