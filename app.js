  const express = require('express');
  const app = express();
  const {logger}  = require('./middleware/logger');
  const {NotFound, Errorhandler}  = require('./middleware/error');
  const connectToDB = require('./config/db');
  const port = process.env.PORT || 3000;  
  require('dotenv').config();

  //connect to database
  connectToDB();

  //middleware
  app.use(logger);
  app.use(express.json());
  app.set('view engine','ejs');
  app.use(express.urlencoded({extended:false}));

  //routes
  app.use('/api/books', require('./router/book'));
  app.use('/api/authors', require('./router/author'));
  app.use('/api/auth', require('./router/auth'));
  app.use('/api/users', require('./router/user'));
  app.use('/password' , require('./router/password'))

  //not found middleware
  app.use(NotFound)

  //error handling middleware
  app.use(Errorhandler)

  //start the server
  app.listen(port, () => {
    console.log(`Example app listening ${process.env.NODE_ENV} at http://localhost:${port}`);
  });
