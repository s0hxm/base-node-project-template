const dotenv = require('dotenv');

dotenv.config();        //when we actulaly call this file it will actually require the module and the dotenv returns an object which is called the config function to get our environment variables in place 

module.exports = {
    PORT:process.env.PORT               //every file in which we need a variable we dont need a separate env there, all the exports will be in .env and we will import config file

}


