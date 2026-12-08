const { User, Draw, DrawUser, DrawItem } = require('../models');

function shuffle(array) {
    const arr = [...array]; // копия, чтобы не мутировать оригинал
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]]; // swap
    }
    return arr;
}

class DrawsService {
    async list() {
        const draws = await Draw.findAll({
            order: [['createdAt', 'DESC']],
            include: [
                'users'
            ]
        });
        return draws;
    }

    async myDraws(user) {
        const draws = await Draw.findAll({
            order: [['createdAt', 'DESC']],
            include: [
                {
                    model: User,
                    as: 'users',
                    where: { id: user.id },
                }
            ]
        });
        return draws;
    }

    async getUsers() {
        const users = await User.findAll({
            where: {
                role: 'user'
            }
        });
        return users;
    }

    async add(data) {
        const userIds = data['users[]'] ?? data.users ?? [];
        if (!Array.isArray(userIds) || userIds.length === 0) {
            throw new Error('Список участников пуст');
        }

        const numbers = shuffle(data.items.split(','));

        if (numbers.length != userIds.length) {
            throw new Error('Количество участников не совпадает с количеством номеров');
        }

        return Draw.sequelize.transaction(async (t) => {
            const draw = await Draw.create({ name: data.name }, { transaction: t });

            for (const userId of userIds) {
                await DrawUser.create({
                    draw_id: draw.id,
                    user_id: userId
                },
                    { transaction: t }
                );
            }

            for (const number of numbers) {
                await DrawItem.create({
                    draw_id: draw.id,
                    number
                },
                    { transaction: t }
                );
            }

            return draw;
        });

    }

    async remove(id) {
        await Draw.destroy({
            where: { id }
        });
    }

    async getDraw(id) {
        const draw = await Draw.findOne({
            where: { id },
            include: [
                { model: User, as: 'users' },
                {
                    model: DrawItem,
                    as: 'items',
                    separate: true,
                    order: [['id', 'ASC']],
                    include: [
                        { model: User, as: 'user' }
                    ]
                }
            ]
        });

        return draw;
    }

    async selectDrawItem(id, user) {
        try {

            const [updated] = await DrawItem.update(
                { user_id: user.id },
                {
                    where: {
                        id,
                        user_id: null          // ← условие в самом UPDATE
                    }
                }
            );

            if (updated === 0) {
                // либо жребия нет, либо он уже занят
                throw new Error('Жребий уже выбран или не найден');
            }

            const item = await DrawItem.findByPk(id);

            let status = 2;

            const pickedCount = await DrawItem.count({
                where: {
                    draw_id: item.draw_id,
                    user_id: null
                }
            });

            if (pickedCount == 0)
                status = 3;

            await Draw.update(
                { status },
                {
                    where: {
                        id: item.draw_id
                    }
                }
            );

            return item;
        } catch (error) {
            throw new Error('Жребий уже был выбран!')
        }
    }
}

module.exports = new DrawsService();