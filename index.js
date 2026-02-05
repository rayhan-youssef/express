const express = require('express');
const path = require('path');
const { workingHours } = require('./middlewares');
const routes = require('./routes');

const app = express();
const PORT =  3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(workingHours);

app.use(routes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
