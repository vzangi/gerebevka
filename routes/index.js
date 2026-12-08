const authRouter = require('./auth');
const usersRouter = require('./users');
const drawsRouter = require('./draws');
const { isAuth } = require('../inc/auth');

module.exports = (app) => {

    app.use('/', authRouter);

    app.use('/users', usersRouter);
    
    app.use('/draws', isAuth, drawsRouter);

}