import { v2 as cloudinary } from "cloudinary";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";


//API TO CREATE A NEW ROOM FOR A HOTEL
export const createRoom = async (req, res) => {
    try {
        const { roomType, price, pricePerNight, amenities } = req.body;

        const hotel = await Hotel.findOne({ owner: req.auth.userId })
        if (!hotel) return res.json({ success: false, message: "No Hotel Found" });

        //upload images to cloudinary
        const uploadImages = req.files.map(async (file) => {
            const response = await cloudinary.uploader.upload(file.path);
            return response.secure_url;
        })
        //wait for all upload to complete
        const images = await Promise.all(uploadImages)
        await Room.create({
            hotel: hotel._id,
            roomType,
            pricePerNight: +pricePerNight,
            amenities: JSON.parse(amenities),
            images,
        })
        res.json({ success: true, message: "Room Created successfully" })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


//API TO GET ALL ROOM
export const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find({ isAvailable: true }).populate({
            path: 'hotel',
            populate: {
                path: 'owner',
                select: 'image'
            }
        }).sort({ createdAt: -1 })
        res.json({ success: true, rooms });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }

}
//API TO GET SPECIFIC ROOM BY ID
export const getRoomById = async (req, res) => {
    try {
        const { id } = req.params;

        // Skip if ID is just a string literal like "owner" or not a valid Mongodb ID
        if (id === 'owner' || !id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.json({ success: false, message: "Invalid Room ID format" });
        }

        const room = await Room.findById(id).populate({
            path: 'hotel',
            populate: {
                path: 'owner',
                select: 'image'
            }
        });
        if (!room) return res.json({ success: false, message: "Room Not Found" });
        res.json({ success: true, room });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

//API TO GET ALL ROOMS for specific hotel
export const getOwnerRooms = async (req, res) => {
    try {
        const hotelData = await Hotel.findOne({ owner: req.auth.userId })
        if (!hotelData) return res.json({ success: false, message: "No Hotel Found" });

        const rooms = await Room.find({
            hotel: { $in: [hotelData._id, hotelData._id.toString()] }
        }).populate("hotel");
        res.json({ success: true, rooms });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
//API TO  toggle availability of room

export const toggleRoomAvailability = async (req, res) => {
    try {
        const {
            roomId
        } = req.body;

        // Validation for roomId format
        if (!roomId || !roomId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.json({ success: false, message: "Invalid Room ID format" });
        }

        const roomData = await Room.findById(roomId);
        if (!roomData) return res.json({ success: false, message: "Room not found" });

        roomData.isAvailable = !roomData.isAvailable;
        await roomData.save();
        res.json({ success: true, message: "Room availability Update" });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }

}