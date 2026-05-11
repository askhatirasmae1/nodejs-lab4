const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const ejsLayouts = require('express-ejs-layouts');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(ejsLayouts);
app.set('layout', 'layout');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

const productController = require('./controllers/productController');

app.get('/', (req, res) => {
  res.redirect('/products');
});

app.get('/products', productController.getAllProducts);
app.get('/products/create', productController.showCreateForm);
app.post('/products/create', productController.createProduct);
app.get('/products/edit/:id', productController.showEditForm);
app.get('/products/:id', productController.getProductById);
app.post('/products/:id/update', productController.updateProduct);
app.post('/products/:id/delete', productController.deleteProduct);

app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page non trouvée',
    message: 'La page que vous recherchez n’existe pas.'
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).render('error', {
    title: 'Erreur serveur',
    message: 'Une erreur est survenue sur le serveur.'
  });
});

app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`);
});