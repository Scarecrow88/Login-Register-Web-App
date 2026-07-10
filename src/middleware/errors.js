function errorHandler(mess, code = 500) {
    let errorVal = new Error (mess)
    if (code) {
        errorVal.status = code;
    }
    return errorVal;
}
module.exports = errorHandler;