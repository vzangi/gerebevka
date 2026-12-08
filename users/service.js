const { User } = require('../models'); 
const bcrypt = require('bcrypt');

class UsersService {
    // Добавление пользователя
    async addUser(user) {

        // Проверяю, есть ли пользователь с таким логином
        const existing = await User.findOne({
            where: {
                login: user.login
            }
        });

        // Если есть - генерирую ошибку
        if (existing) {
            throw new Error(`Пользователь с логином ${user.login} уже зарегестрирован`);
        }

        // Хэширую пароль
        const saltRounds = 10;
        user.password = await bcrypt.hash(user.password, saltRounds);

        // Создаю пользователя
        const newUser = await User.create(user);

        return newUser;
    }

    async list() {
        const users = await User.findAll();
        return users;
    }

    async add(user) {
        const newUser = await this.addUser(user);
        return newUser;
    }

    async makeAdmin() {
        const admin = {
            name: 'Администратор',
            login: process.env.ADMIN_LOGIN,
            password: process.env.ADMIN_PASSWORD,
            role: 'admin'
        }
        await this.addUser(admin);
    }

    async remove(id) {
        await User.destroy({
            where: { id }
        });
    }

    async getUser(id) {
        const user = await User.findByPk(id);
        return user;
    }

    async update(user, id) {
        if (user.password != '') {
            // Хэширую пароль
            const saltRounds = 10;
            user.password = await bcrypt.hash(user.password, saltRounds);
        } else {
            delete user.password;
        }
        await User.update(user, { where: { id }});
    }
}

module.exports = new UsersService();