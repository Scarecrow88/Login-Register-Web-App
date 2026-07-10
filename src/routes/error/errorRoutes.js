'use strict'
const express = require ('express');
const error = require ('../../middleware/errors.js');
const responseWeb = require ('../../web/response.js');
const router = express.Router ();
router.get(/(.*)/, (req, res, next) => {
    //console.log(req.path);
    const mess = "Page not found";
    const stat = 404;
    responseWeb.error (req, res, mess, stat);
    res.render ("errorPage.ejs", {
        message: mess,
        status: stat
    });
    next (error (mess, stat));
});
module.exports = router;