basic nodejs template


`src` -> all actual source code regarding the project will reside, this will not include any kind of tests.
might prefer making a separate tests folder for testing


a closer look at `src` 

1. `config folder` : any and everything regarding configs/ setup of library or module will be done.
    eg: setting up a dotenv st we can use environment variables anywhere in a cleaner fashion, this is done in the serverconfig.js file
    eg2: logging library to prepare meaningful logs, same config to be done here

2. `routes folder`: registering a route and the corresponding the middleware and controllers to it. 
    eg: inside the routes we have v1 folder for api version 1 

3. `middlewares` : intercepts the incoming requests where we can write our validators, authenticators etc

4. `controllers` : somewhat of last middlewares as business layer is called after controllers to execute the business logic. in controllers we recieve the incoming request and data and then its passed to the busineess layer, once business layer gives output we structure the API response in controllers and send the output

5. `repository` : this folder contains all the logic using which interact the db by writing queries. All raw/ ORM queries will go here. 

6. `services` : contains the buiness logic and interacts with repo for data from DB

7. `utils` : contains helper methods, error classes etc

inside `src/config` folder create a file config.json and write the following code.
if setting up development environment, write the name of your username and pass of your db, also mention the dialect of the db.

{
  "development": {
    "username": "root",
    "password": "soham123",
    "database": "database_development",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": null,
    "database": "database_production",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}


** in case of testing/ prod environment replace the host with the hosted db url

