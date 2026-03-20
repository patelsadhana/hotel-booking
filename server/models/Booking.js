import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    user: { type: String, ref: "User", required: true },
    room: { type: mongoose.Schema.Types.ObjectId, ref: "Room", required: true },
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel", required: true },
    checkInDate: { type: Date, required: true },
    checkOutDate: { type: Date, required: true },
    totalPrice: { type: Number, required: true },
    stayDuration: { type: Number },
    stayType: { type: String },
    guests: { type: Number, required: true },
    status: {
        type: String,
        enum: ["pending", "confirmed", "cancelled"],
        default: "pending",
    },
    paymentMethod: {
        type: String,
        require: true,
        default: "Pay At Hotel",
    },
    isPaid: { type: Boolean, default: false },
    refundStatus: {
        type: String,
        enum: ["none", "pending", "processed"],
        default: "none",
    },
    refundAmount: { type: Number, default: 0 },
    refundProcessedDate: { type: Date },
    cancelledAt: { type: Date }
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;