const drawService = require('./service');

class DrawsController {
    async myDraws(req, res) {
        try {
            const { user } = req;
            const draws = await drawService.myDraws(user);
            const activeDraws = draws.filter(d => d.status !== 3)
            if (activeDraws.length == 1) {
                return res.redirect(`/draws/show/${activeDraws[0].id}`);
            }
            res.render('draws/list_user', { 
                draws,
                title: 'Список жеребьёвок'
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('Error 500');
        }
    }

    async allDraws(req, res) {
        try {
            const draws = await drawService.list();
            res.render('draws/list', { 
                draws,
                title: 'Список жеребьёвок'
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('Error 500');
        }
    }

    async addPage(req, res) {
        try {
            const users = await drawService.getUsers();
            res.render('draws/add', { 
                users,
                title: 'Создание жеребьёвки'
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('Error 500');
        }
    }

    async add(req, res) {
        try {
            const data = req.body;
            await drawService.add(data);
            res.redirect('/draws/list')
        } catch (error) {
            console.log(error);
            res.status(500).send('Error 500');
        }
    }

    async remove(req, res) {
        try {
            const { id } = req.params;
            await drawService.remove(id);
            res.redirect('/draws/list');
        } catch (error) {
            console.log(error);
            res.redirect('/');
        }
    }

    async show(req, res) {
        try {
            const { id } = req.params;
            const { user } = req;
            const draw = await drawService.getDraw(id);
            const exist = draw.users.some(u => u.id == user.id);
            if (user.role != 'admin')
                if (!exist)
                    throw new Error(`Пользователь ${user.name} не найден в списке участников жеребьёвки № ${id}`);

            res.render('draws/show', {
                title: draw.name,
                draw
            })
        } catch (error) {
            console.log(error);
            res.redirect('/');
        }
    }

    async selectDrawItem(req, res) {
        try {
            const { id } = req.params;
            const item = await drawService.selectDrawItem(id, req.user);
            res.json({
                number: item.number,
                name: req.user.name
            })
        } catch (error) {
            res.json({
                error: error.message
            })
        }
    }

}

module.exports = new DrawsController();