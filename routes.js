const express = require('express');

const router = express.Router();

router
  .get('/', (req, res) => {
    res.render('home', { active: 'home' });
  })
  .get('/our-services', (req, res) => {
    res.render('our-services', { active: 'services' });
  })
  .get('/contact-us', (req, res) => {
    res.render('contact', { active: 'contact' });
  });


module.exports = router;

