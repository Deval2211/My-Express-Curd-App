var express = require('express');
var router = express.Router();
var Product = require('../models/product');
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/home', function(req, res, next) {
  res.render('home');
});
router.get('/about', function(req, res, next) {
  res.render('about');
});
router.get('/add-product', function(req, res, next) {
  res.render('add-product');
});
router.post('/add-product-process', function(req, res, next) {
  var myData = new Product({
    name: req.body.name,
    price: req.body.price,
    description: req.body.description
  });
  myData.save().then(() => res.send("Data Inserted")).catch((err) => console.log(err));
});
// router.get('/display-product', function(req, res, next) {
//   ProductModel.find().then((myData) => {
//     res.render('display-product', { products: data });
//   }).catch((err) => console.log(err));
// });
router.get('/display-product-api', function(req, res, next) {
  Product.find().then((data) => {
    res.json(data);
  }).catch((err) => console.log(err));
});
module.exports = router;
