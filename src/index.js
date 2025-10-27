//for server config


const express = require('express');
const serverconfig = require('./config/serverconfig');
//const logger = require('./config/loggerconfig');


const apiRoutes = require('./routes')
const app = express();

app.use('/api', apiRoutes);

app.listen(serverconfig.PORT, () =>{
    console.log(`successfully started server on port : ${serverconfig.PORT}`) 
    //logger.info("successfully started the server", "root")
});

