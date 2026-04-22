import {
    createHotelService,
    deleteHotelByIdService,
    getAllHotelsService,
    getHotelByIdService,
    updateHotelByIdService
} from '../services/hotel.service';
import { Request, Response } from 'express';

export async function createHotelHandler(req: Request, res: Response) {
    const hotelresponse = await createHotelService(req.body);

    res.status(201).json({ 
        message: 'Hotel created successfully',
        data: hotelresponse,
        success: true
    });
    }

export async function getHotelByIdHandler(req: Request, res: Response) {
    const hotelresponse = await getHotelByIdService(Number(req.params.id));
    if (!hotelresponse) {
        return res.status(404).json({
            message: 'Hotel not found',
            data: null,
            success: false
        });
    }

    res.status(200).json({
        message: 'Hotel retrieved successfully',
        data: hotelresponse,
        success: true
    });
}

export async function getAllHotelsHandler(req: Request, res: Response) {
    const hotelresponse = await getAllHotelsService();
    res.status(200).json({
        message: 'Hotels retrieved successfully',
        data: hotelresponse,
        success: true
    });
}

export async function updateHotelHandler(req: Request, res: Response) {
    const hotelresponse = await updateHotelByIdService(Number(req.params.id), req.body);
    if (!hotelresponse) {
        return res.status(404).json({
            message: 'Hotel not found',
            data: null,
            success: false
        });
    }

    res.status(200).json({
        message: 'Hotel updated successfully',
        data: hotelresponse,
        success: true
    });
}

export async function deleteHotelHandler(req: Request, res: Response) {
    const deleted = await deleteHotelByIdService(Number(req.params.id));
    if (!deleted) {
        return res.status(404).json({
            message: 'Hotel not found',
            data: null,
            success: false
        });
    }

    res.status(200).json({
        message: 'Hotel deleted successfully',
        data: { id: Number(req.params.id) },
        success: true
    });
}
