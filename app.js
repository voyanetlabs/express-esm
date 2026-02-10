"use strict";

import 'dotenv/config';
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
app.use(express.static(path.join(__dirname,'public')));

app.use('/', indexRouter);

export default app;