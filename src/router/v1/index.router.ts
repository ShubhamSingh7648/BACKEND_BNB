import express from 'express';
import pingRouter from './ping.router';
import hotelRouter from './hotel.router';

const router = express.Router();

router.use('/ping', pingRouter);
router.use('/hotel', hotelRouter);

export default router;