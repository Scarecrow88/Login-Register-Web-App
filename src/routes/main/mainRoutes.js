'use strict'
const express = require ('express');
const responseWeb = require ('../../web/response.js');
const controller = require ('../user/databaseIndex.js');
const isLoggedIn = require ('../../authentication/isLoggedIn.js');
const tokenSecurity = require('./tokenSecurity.js');
const router = express.Router ();
router.get ('/', isLoggedIn (), mainPage);
router.get ('/edit/:id', tokenSecurity (), edit);
router.post ('/edit/:id', tokenSecurity (), update)
router.get ('/logout', signOut);
router.post ('/delete/:id', tokenSecurity (), singleDelete);
function mainPage (req, res, next)  {
    try {
        return responseWeb.success (req, res, 'Landing page loaded', 200, {
            render: {
                view: 'landingPage.ejs',
                data: { 
                    title: `Login Register | Landing Page`,
                }
            }
        });
    }
    catch (err) {
        next (err);
    }
}
function edit (req, res, next) {
    try {
        const user = req.session.user;
        if (!user) {
            return res.redirect ('/auth');
        }
        return responseWeb.success (req, res, 'Landing page loaded', 200, {
            render: {
                view: 'edit.ejs',
                data: { 
                    title: "Login Register | Edit Account ",
                    user: user
                }
            }
        });
    }
    catch (err) {
        next (err);
    }
}
async function update (req, res, next) {
    try {
        if (!req.params.id) {
            return responseWeb.error (req, res, 'Missing user ID', 400);
        }
        const localUser = await controller.addOne (req.body, req.params.id);
        if (!localUser) {
            return responseWeb.error (req, res, 'User not found or not updated', 404);
        }
        if (req.session) {
            req.session.user = localUser;
        }
        return responseWeb.success (req, res, 'User updated successfully', 302, {
            redirect: '/'
        });
    }
    catch (err) {
        next (err);
    }
}
function signOut (req, res, next) {
    try {
        res.clearCookie ('cookieLogin');
        return responseWeb.success (req, res, 'You are sign out', 200, {
            redirect: '/'
        });
    }
    catch (err) {
        next (err);
    }
}
async function singleDelete (req, res, next) {
    try {
        const read = req.params.id;
        const deleted = await controller.deleteOne (read);
        console.log (!deleted);
        if (!deleted) {
            return responseWeb.error (req, res, 'User not found', 404);
        }
        res.clearCookie ('cookieLogin')
        return responseWeb.success (req, res, 'Deleted account', 200, {
            render: {
                view: 'landingPage.ejs',
                data: { 
                    title: 'Sesión cerrada' 
                }
            }
        });
    } 
    catch (err) {
        next (err);
    }
};
module.exports = router;