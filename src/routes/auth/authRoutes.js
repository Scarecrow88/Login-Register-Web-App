'use strict'
const express = require ('express');
const isLoggedIn = require ('../../authentication/isLoggedIn.js');
const responseWeb = require ('../../web/response.js');
const controller = require ('./databaseIndex.js');
const router = express.Router ();
router.get ('/', isLoggedIn (), loginPage);
router.post ('/login', signIn);
function loginPage (req, res) {
    return responseWeb.success (req, res, 'Login page loaded', 200, {
        render: {
            view: 'login.ejs',
            data: { 
                title: `Login Register | Sign in`,
                message: null
            }
        }
    });
}
async function signIn (req, res, next) {
    try {
        const localUser = await controller.login (req.body.AUTNICKNAME, req.body.AUTPASSWORD);
        if (localUser.success == false) {
            return responseWeb.success (req, res, 'Internal error', 400, {
                render: {
                    view: 'login.ejs',
                    data: { 
                        title: `Login Register | Sign in`,
                        message: localUser.message 
                    }
                }
            });
        }
        req.session.user = localUser;
        return responseWeb.success (req, res, 'Successful login', 200, {
            redirect: '/'
        });
    } 
    catch (err) {
        next (err);
    }
}
module.exports = router; 