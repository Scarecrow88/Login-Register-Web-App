const dotenv = require ('dotenv');
dotenv.config ({
    path: './.env'
});
module.exports = {
    app: {
        port: process.env.PORT
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'secretnote',
        expiresIn: process.env.JWT_EXPIRES_IN,
        cookieExpires: process.env.JWT_COOKIE_EXPIRES
    },
    mysql: {
        host: process.env.MYSQL_HOST || 'localhost',
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || '',
        database: process.env.MYSQL_DB || 'test'
    }
}