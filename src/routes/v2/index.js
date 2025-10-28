const express = require('express');
const Router = express.Router();

Router.get('/info', (req, res) => {
    return res.json({msg: 'coming from v2 api'})
})

module.exports = Router;

