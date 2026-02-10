"use strict";

import 'dotenv/config';
import express from 'express';
import logger from 'morgan';
import path from 'node:path';

import { __dirname } from './paths.js';

import indexRouter from './routes/index.js';

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname,'client','dist')));

app.use('/', indexRouter);

export default app;