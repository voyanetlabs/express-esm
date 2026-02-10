"use strict";

import 'dotenv/config';
import createError from 'http-errors';
import express from 'express';
import logger from 'morgan';
import path from 'node:path';

import { __dirname } from './paths.js';

import indexRouter from './routes/index.js';

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname,'client','dist')));

app.use('/', indexRouter);

// catrch 404
app.use((req, res, next) => {
  next(createError(404));
});

app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development'? err : {};

  res.status(err.status || 500);
  res.render('error');
})

export default app;