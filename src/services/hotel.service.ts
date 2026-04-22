import { CreateHotelDto, UpdateHotelDto } from "../dto/hotel.dto";
import { createHotel, deleteHotelById, findHotelById, getAllHotels, updateHotelById } from "../repositories/hotel.repository";

export async function createHotelService(hoteldata: CreateHotelDto) {
    const hotel = await createHotel(hoteldata);
    return hotel;
}

export async function getHotelByIdService(id: number) {
    const hotel = await findHotelById(id);
    return hotel;
}

export async function getAllHotelsService() {
    const hotels = await getAllHotels();
    return hotels;
}

export async function updateHotelByIdService(id: number, data: UpdateHotelDto) {
    const hotel = await updateHotelById(id, data);
    return hotel;
}

export async function deleteHotelByIdService(id: number) {
    const isDeleted = await deleteHotelById(id);
    return isDeleted;
}
