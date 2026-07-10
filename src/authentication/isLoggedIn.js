'use strict'
const responseWeb = require ('../web/response.js');
const auth = require ('../authentication/authToken.js')
module.exports = function isLoggedIn () {
    function middleware (req, res, next) {
        if (req.session.user) {  
            
            let token = auth.checkToken.confirmToken (req, res, parseInt (req.session.user.USEID));
            return responseWeb.success (req, res, 'Account page loaded', 200, {
                render: {
                    view: 'dashboard.ejs',
                    data: { 
                        title: "Login Register | ",
                        user: req.session.user
                    }
                }
            });
            return;
        }
        else {
            next ();
        }
        
    }
    return middleware;
}