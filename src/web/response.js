exports.success = function (req, res, mess = '', stat = 200, options = {}) {
    console.log(mess);
    if (options.redirect) {
        return res.redirect (options.redirect);
    }
    res.status (stat);
    if (options.render) {
        return res.render (options.render.view, options.render.data || {});
    } 
    else if (options.json) {
        return res.json ({
            success: true,
            message: mess,
            ...options.json
        });
    } 
    else {
        return res.send (mess);
    }
};
exports.error = function (req, res, mess = '', stat) {
    res.status (stat);
    // res.render ("errorPage.ejs", {
    //     message: mess,
    //     status: stat
    // });
}