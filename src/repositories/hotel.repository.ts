import { initHotelModel } from '../db/models/hotel';
import sequelize from '../db/models/sequelize';
import { CreateHotelDto, UpdateHotelDto } from '../dto/hotel.dto';
import logger from '../config/logger.config';

const HotelModel = initHotelModel(sequelize);

export const createHotel = async (data: CreateHotelDto) => {
  logger.info('Creating hotel record', {
    name: data.name,
    location: data.location
  });

  const hotel = await HotelModel.create({
    name: data.name,
    address: data.address,
    location: data.location,
    rating: data.rating ?? 0,
    ratingCount: data.ratingCount ?? 0
  });

  logger.info('Hotel created successfully', { id: hotel.id });
  return hotel;
};

export const findHotelById = async (id: number) => {
  logger.info('Finding hotel by id', { id });
  const hotel = await HotelModel.findByPk(id);
  if (!hotel) {
    logger.warn('Hotel not found', { id });
  } else {
    logger.info('Hotel found', { id: hotel.id });
  }
  return hotel;
};

export const getAllHotels = async () => {
  logger.info('Fetching all hotels');
  const hotels = await HotelModel.findAll();
  logger.info('Fetched hotels successfully', { count: hotels.length });
  return hotels;
};

export const updateHotelById = async (id: number, data: UpdateHotelDto) => {
  logger.info('Updating hotel by id', { id });
  const hotel = await HotelModel.findByPk(id);
  if (!hotel) {
    logger.warn('Hotel not found for update', { id });
    return null;
  }

  const updatedHotel = await hotel.update({
    name: data.name,
    address: data.address,
    location: data.location,
    rating: data.rating,
    ratingCount: data.ratingCount
  });

  logger.info('Hotel updated successfully', { id: updatedHotel.id });
  return updatedHotel;
};

export const deleteHotelById = async (id: number) => {
  logger.info('Deleting hotel by id', { id });
  const deletedCount = await HotelModel.destroy({
    where: { id }
  });

  if (deletedCount === 0) {
    logger.warn('Hotel not found for delete', { id });
    return false;
  }

  logger.info('Hotel deleted successfully', { id });
  return true;
};
