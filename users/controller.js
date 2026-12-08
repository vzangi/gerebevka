const userService = require('./service');

class UsersController {
    async list(req, res) {
        try {
            const users = await userService.list();
            res.render('users/list', { 
                users,
                title: 'Список участников'
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('Error 500');
        }
    }

    async addPage(req, res) {
        try {
            res.render('users/add', {
                title: 'Добавление участника'
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('Error 500');
        }
    }

    async makeAdmin(req, res) {
        try {
            await userService.makeAdmin();
            res.status(200).send('Maked');
        } catch (error) {
            console.log(error);
            res.status(500).send(error.message);
        }
    }

    async add(req, res) {
        try {
            const user = req.body;
            await userService.add(user);
            res.redirect('/users');
        } catch (error) {
            console.log(error);
            res.redirect('/');
        }
    }

    async remove(req, res) {
        try {
            const { id } = req.params;
            await userService.remove(id);
            res.redirect('/users');
        } catch (error) {
            console.log(error);
            res.redirect('/');
        }
    }

    async editPage(req, res) {
        try {
            const { id } = req.params;
            const user = await userService.getUser(id);
            res.render('users/edit', {
                user,
                title: 'Редактирование участника'
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('Error 500');
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            const user = req.body;
            await userService.update(user, id);
            res.redirect('/users');
        } catch (error) {
            console.log(error);
            res.redirect('/');
        }
    }
}

module.exports = new UsersController();