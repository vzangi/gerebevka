const express = require('express');
const router = express.Router();
const passport = require('passport');
const { isAuth } = require('../inc/auth');

router.get('/', (req, res) => {
    if (req.user) 
        return res.redirect('/point');
    res.render('login', { title: 'Авторизация' });
});

// Выход из сессии
router.get('/logout', (req, res, next) => {
    req.logout((err) => { // Метод Passport для очистки сессии
        if (err) return next(err);
        res.redirect('/');
    });
});

// Авторизация
router.post('/', passport.authenticate('local', {
        successRedirect: '/point',
        failureRedirect: '/'
    })
);

// Распределение по роли
router.get('/point', isAuth, (req, res) => {
    if (req.user.role == 'admin') return res.redirect('/draws/list');
    res.redirect('/draws');
});

// Добавляю пользователя в шаблон
router.use((req, res, next) => {
    res.locals.user = req.user;
    next();
});

module.exports = router;
