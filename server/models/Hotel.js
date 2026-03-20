import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema(

    {
        name: { type: String, required: true },
        address: { type: String, required: true },
        contact: { type: String, required: true },
        owner: { type: String, required: true, ref: "User" },
        city: { type: String, required: true },
        images: { type: Array, default: [] },
        description: { type: String },
        rating: { type: Number, default: 0, min: 0, max: 5 },
        priceType: { type: String, default: 'night' }, // night, day, day/night
    }, { timestamps: true });

const Hotel = mongoose.model("Hotel", hotelSchema);

export default Hotel;