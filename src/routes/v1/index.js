const express = require('express');
const Router = express.Router();

Router.get('/info', (req, res) => {
  return res.json({ msg: "ok" });
});

module.exports = Router;
