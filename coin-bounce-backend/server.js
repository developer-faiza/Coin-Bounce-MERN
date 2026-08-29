const express = require('express');
const dbConnect = require('./database/index');
const router = require('./routes/index');
const errorHandler = require('./middlewares/errorHandler');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();

app.use(cookieParser());

app.use(
  cors({
    origin: true,
    credentials: true,
    optionsSuccessStatus: 200
  })
);

app.use(express.json({ limit: '50mb' }));

app.use(router);

dbConnect();

app.use('/storage', express.static('storage'));

app.use(errorHandler);

module.exports = app;
