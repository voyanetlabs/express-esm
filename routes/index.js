import {Router} from 'express';

const router = Router();

router.get('/', async (req, res) => {
  res.render('index', {title: 'EXPRESSesm'});
});

export default router;