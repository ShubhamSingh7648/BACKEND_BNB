import express from 'express';
import {
  createHotelHandler,
  deleteHotelHandler,
  getAllHotelsHandler,
  getHotelByIdHandler,
  updateHotelHandler
} from '../../controller/hotel.controller';
import { validate } from '../../validator';
import { createHotelSchema, updateHotelSchema } from '../../validator/hotel.validator';
const hotelRouter = express.Router();

hotelRouter.post('/', validate(createHotelSchema), createHotelHandler);
hotelRouter.get('/', getAllHotelsHandler);

hotelRouter.get('/:id', getHotelByIdHandler);
hotelRouter.put('/:id', validate(updateHotelSchema), updateHotelHandler);
hotelRouter.delete('/:id', deleteHotelHandler);

export default hotelRouter;
