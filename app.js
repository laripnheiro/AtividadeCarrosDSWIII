const express = require('express');
const path = require('path');
const fs = require('fs');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = 6200;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use(expressLayouts);
app.set('layout', 'layout');

function readJson(filename) {
  try {
    const data = fs.readFileSync(path.join(__dirname, filename), 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading', filename, err);
    return [];
  }
}

app.get('/', (req, res) => {
  res.render('index', { title: 'Loja de Automoveis' });
});

app.get('/quemsou', (req, res) => {
  const aluno = {
    nome: 'Larissa Pinheiro',
    curso: 'Desenvolvimento de Software Multiplataforma',
    descricao: 'Esse projeto foi desenvolvido para mostrar ofertas de carros, novos e seminovos.'
  };
  res.render('quemsou', { aluno });
});

app.get('/ofertas', (req, res) => {
  const ofertas = readJson('ofertas.json');
  res.render('ofertas', { ofertas });
});

app.get('/novos', (req, res) => {
  const novos = readJson('novos.json');
  res.render('novos', { novos });
});

app.get('/seminovos', (req, res) => {
  const seminovos = readJson('seminovos.json');
  res.render('seminovos', { seminovos });
});

app.use((req, res) => {
  res.status(404).send('404 - Not Found');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});



