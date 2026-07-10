'use strict'
const path = require ('path');
const express = require ('express');
const session = require ('express-session');
const cookieParser = require ('cookie-parser');
const morgan = require ('morgan');
const cors = require ('cors');
const config = require ('./config.js');
const mainRoutes = require ('./routes/main/mainRoutes.js')
const userRoutes = require ('./routes/user/userRoutes.js');
const authRoutes = require ('./routes/auth/authRoutes.js');
const errorRoutes = require ('./routes/error/errorRoutes.js');
const errorResponse = require ('./web/errorResponse.js');
const app = express ();
let pathPublic = express.static (path.join (__dirname + '/public'));
let viewURL = path.join (__dirname + '/views');
app
    // Settings
    .set ('port', config.app.port)
    .set ('views', viewURL)
    .set ('view engine', 'ejs')
    // Middleware
    .use (pathPublic)
    .use (cors ({
        origin: '*'
    }))
    .use (cookieParser ())
    .use (morgan ('dev'))
    .use (express.json ())
    .use (express.urlencoded ({
        extended: true
    }))
    .use (session ({
        secret: 'user',
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: false,
            httpOnly: true,
            maxAge: 1000 * 60 * 60
        },
        name: 'cookieLogin'
    }))
    //Routes
    .use ('/', mainRoutes)
    .use ('/user', userRoutes)
    .use ('/auth', authRoutes)
    .use (errorRoutes)
    .use (errorResponse)
module.exports = app;