'use strict'
const express = require ('express');
const isLoggedIn = require ('../../authentication/isLoggedIn.js');
const responseWeb = require ('../../web/response.js');
const controller = require ('./databaseIndex.js');
const router = express.Router ();
router.get ('/', isLoggedIn (), read);
router.post ('/create', create);
function read (req, res, next) {
    try {
        return responseWeb.success (req, res, 'Sign up page loaded', 200, {
            render: {
                view: 'register.ejs',
                data: { 
                    title: `Login Register | Create User`,
                }
            }
        });
    }
    catch (err) {
        next (err);
    }
};
async function create (req, res, next) {
    try {
        const localUser = await controller.addOne (req.body, null);
        if (!localUser) {
            return responseWeb.error (req, res, 'Usuario eliminado y sesión destruida', 400);
        }
        if (req.session) {
            req.session.user = localUser;
        }
        return responseWeb.success (req, res, 'User successfully saved', 302, {
            redirect: '/'
        });
    } 
    catch (err) {
        next (err);
    }
}
module.exports = router;