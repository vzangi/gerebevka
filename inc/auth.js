module.exports = {
    // Проверка на авторизацию
    isAuth: (req, res, next) => {
        if (req.isAuthenticated()) {
            return next(); // Пользователь авторизован (в сессии есть данные)
        }
        
        res.redirect('/');
    }, 

    // Проверка на права администратора
    isAdmin: (req, res, next) => {
        if (req.isAuthenticated()) {
            if (req.user.role == 'admin') {
                return next(); // Пользователь является администратором
            }
        }
        
        res.redirect('/');
    }
}