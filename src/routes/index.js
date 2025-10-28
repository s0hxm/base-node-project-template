// Re-export the canonical lowercase `routes` module to avoid casing conflicts
module.exports = require('../routes');
const express = require('express');
// use relative path to load the v1 routes module
const v1Routes = require('./v1');
const v2Routes = require('./v2')
const Router = express.Router();

// mount the v1 routes under /v1
Router.use('/v1', v1Routes);
Router.use('/v2', v2Routes)
// Router.use('/v2', v2Routes);

module.exports = Router;