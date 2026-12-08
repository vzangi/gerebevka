require('dotenv').config({
    quiet: true
})

const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.locals.basedir = path.join(__dirname, 'views');

app.use(express.urlencoded({ extended: false }));

app.use(express.static('public'));

require('./inc/passport')(app);

require('./routes')(app);

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => {
    console.log(`Приложение запущено на порту ${PORT}`);
})