const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const { User } = require('../models');

module.exports = (app) => {
    // Настройка сессии
    app.use(session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: { secure: false } // true только для HTTPS
    }));
    app.use(passport.initialize());
    app.use(passport.session());

    // Стратегия проверки логина/пароля
    passport.use(
        new LocalStrategy(
            async (username, password, done) => {
                try {
                    // Ищем пользователя в базе (пример с async/await)
                    const user = await User.findOne({
                        where: {
                            login: username
                        }
                    });

                    if (!user) {
                        return done(null, false, { message: 'Неверный логин или пароль' });
                    }

                    // Сравниваем введенный пароль с хешем в базе
                    const isValid = await bcrypt.compare(password, user.password);

                    if (!isValid) {
                        return done(null, false, { message: 'Неверный логин или пароль' });
                    }

                    // Успех: передаем объект пользователя дальше
                    return done(null, user);
                } catch (err) {
                    // Ошибка сервера (неверный запрос к БД и т.п.)
                    return done(err);
                }
            }
        )
    );

    // Сохранение ID пользователя в сессии
    passport.serializeUser((user, done) => done(null, user.id));
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findByPk(id);
            done(null, user); // Теперь req.user будет содержать объект пользователя
        } catch (err) {
            done(err);
        }
    });
}