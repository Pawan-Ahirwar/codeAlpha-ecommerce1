const express = require('express');
const { createProduct, getAllProducts } = require('../controllers/productsController');

const router = express.Router();


router.post('/add', createProduct);


router.get('/all', getAllProducts);

module.exports = router;