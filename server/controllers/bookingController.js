import Booking from "../models/Booking.js";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";

// function to check availability of room
const checkAvailability = async ({ checkInDate, checkOutDate, room }) => {
    try {
        const bookings = await Booking.find({
            room,
            checkInDate: { $lte: checkOutDate },
            checkOutDate: { $gte: checkInDate },
        });
        const isAvailable = bookings.length === 0;
        return isAvailable;
    } catch (error) {
        console.error(error.message);
    }
}
// API to check availability of room
// POST /api/booking/check-availability
export const checkAvailabilityAPI = async (req, res) => {
    try {
        const { room, checkInDate, checkOutDate } = req.body;

        // Validation for room ID format
        if (!room || !room.match(/^[0-9a-fA-F]{24}$/)) {
            return res.json({ success: false, message: "Invalid Room ID format" });
        }

        const isAvailable = await checkAvailability({
            checkInDate,
            checkOutDate,
            room,
        });
        res.json({ success: true, isAvailable });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
// API to create new booking
// POST /api/booking/book
export const createBooking = async (req, res) => {
    try {
        const { room, checkInDate, checkOutDate, guests } = req.body;
        const user = req.user._id;

        // Validation for room ID format
        if (room === 'owner' || (room && !room.match(/^[0-9a-fA-F]{24}$/))) {
            return res.json({ success: false, message: "Invalid Room ID format" });
        }

        // Validate input
        if (!room || !checkInDate || !checkOutDate || !guests) {
            return res.json({
                success: false,
                message: "Missing required fields: room, checkInDate, checkOutDate, guests"
            });
        }

        // Before Booking Check Availability
        const isAvailable = await checkAvailability({
            checkInDate,
            checkOutDate,
            room,
        });
        if (!isAvailable) {
            return res.json({ success: false, message: "Room is not available for selected dates" });
        }

        // Get totalPrice from Room
        const roomData = await Room.findById(room).populate("hotel");

        if (!roomData) {
            return res.json({ success: false, message: "Room not found" });
        }

        // calculate total price based on nights
        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);
        const timeDiff = checkOut.getTime() - checkIn.getTime();
        const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));

        if (nights <= 0) {
            return res.json({
                success: false,
                message: "Check-out date must be after check-in date"
            });
        }

        let totalPrice = roomData.pricePerNight;
        const stayType = roomData.hotel.priceType || 'night';
        let stayDuration = nights;
        let stayLabel = stayType;

        if (stayType === 'day') {
            stayDuration = nights + 1;
        } else if (stayType === 'day/night') {
            stayDuration = nights;
            stayLabel = 'day & night';
        }

        totalPrice *= stayDuration;

        const booking = await Booking.create({
            user,
            room,
            hotel: roomData.hotel._id,
            guests: +guests,
            checkInDate,
            checkOutDate,
            totalPrice,
            stayDuration,
            stayType
        })

        console.log('Booking created successfully:', booking._id);

        res.json({
            success: true,
            message: `Booking confirmed! Total: $${totalPrice} for ${stayDuration} ${stayLabel}(s)`,
            booking: {
                _id: booking._id,
                totalPrice,
                stayDuration,
                stayType
            }
        });
    } catch (error) {
        console.error('Booking error:', error);
        res.json({
            success: false,
            message: error.message || "Failed to create booking",
        })
    }
};

// API to get all bookings for a user
// GET /api/bookings/user
export const getUserBooking = async (req, res) => {
    try {
        const user = req.user._id;

        const bookings = await Booking.find({ user })
            .populate("room hotel")
            .sort({ createdAt: -1 })
        res.json({
            success: true,
            bookings
        })
    } catch (error) {
        res.json({ success: false, message: "Failed to fetch bookings" });
    }
}

// API to get all bookings for a hotel owner
export const getHotelBookings = async (req, res) => {
    try {
        const hotel = await Hotel.findOne({ owner: req.auth.userId });
        if (!hotel) {
            return res.json({ success: false, message: "No Hotel found" });
        }

        // Find bookings matching this hotel (resilient to both String and ObjectId formats)
        const bookings = await Booking.find({
            hotel: { $in: [hotel._id, hotel._id.toString()] }
        })
            .populate("room hotel user")
            .sort({ createdAt: -1 });

        // Total Bookings
        const totalBookings = bookings.length;

        // Total Revenue
        const totalRevenue = bookings.reduce(
            (acc, booking) => acc + booking.totalPrice,
            0
        )
        res.json({
            success: true,
            dashboardData: {
                totalBookings,
                totalRevenue,
                bookings,
            }
        })
    } catch (error) {
        res.json({
            success: false,
            message: "Failed to fetch bookings",
        })
    }
}

// API to update payment status
// PATCH /api/booking/:id/pay
export const updatePaymentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user._id;

        // Validation for booking ID format
        if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.json({ success: false, message: "Invalid Booking ID format" });
        }

        // Find the booking and verify it belongs to the user
        const booking = await Booking.findById(id);

        if (!booking) {
            return res.json({
                success: false,
                message: "Booking not found"
            });
        }

        if (booking.user.toString() !== userId.toString()) {
            return res.json({
                success: false,
                message: "Unauthorized to update this booking"
            });
        }

        // Update payment status
        booking.isPaid = true;
        booking.status = 'confirmed';
        await booking.save();

        console.log('Payment status updated for booking:', id);

        res.json({
            success: true,
            message: "Payment status updated successfully",
            booking
        });
    } catch (error) {
        console.error('Error updating payment status:', error);
        res.json({
            success: false,
            message: "Failed to update payment status"
        });
    }
}

// API to cancel a booking
// PATCH /api/booking/:id/cancel
export const cancelBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user._id;

        // Validation for booking ID format
        if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.json({ success: false, message: "Invalid Booking ID format" });
        }

        // Find the booking and verify it belongs to the user
        const booking = await Booking.findById(id);

        if (!booking) {
            return res.json({
                success: false,
                message: "Booking not found"
            });
        }

        if (booking.user.toString() !== userId.toString()) {
            return res.json({
                success: false,
                message: "Unauthorized to cancel this booking"
            });
        }

        // Check if booking is already cancelled
        if (booking.status === 'cancelled') {
            return res.json({
                success: false,
                message: "Booking is already cancelled"
            });
        }

        // Update booking status to cancelled
        booking.status = 'cancelled';
        booking.cancelledAt = new Date();

        // If booking was paid, initiate refund process
        if (booking.isPaid) {
            booking.refundStatus = 'pending';
            booking.refundAmount = booking.totalPrice;
            // Refund will be processed in 3-4 working days (simulated)
            // In real app, this would integrate with payment gateway
        }

        await booking.save();

        console.log('Booking cancelled:', id);

        // Prepare response message
        let message = "Canceling is in process";
        if (booking.isPaid) {
            message += ". Refund will be processed within 3-4 working days.";
        }

        res.json({
            success: true,
            message: message,
            booking
        });
    } catch (error) {
        console.error('Error cancelling booking:', error);
        res.json({
            success: false,
            message: "Failed to cancel booking"
        });
    }
}

// API to delete a booking
// DELETE /api/booking/:id
export const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user._id;

        // Validation for booking ID format
        if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.json({ success: false, message: "Invalid Booking ID format" });
        }

        // Find the booking and verify it belongs to the user
        const booking = await Booking.findById(id);

        if (!booking) {
            return res.json({
                success: false,
                message: "Booking not found"
            });
        }

        if (booking.user.toString() !== userId.toString()) {
            return res.json({
                success: false,
                message: "Unauthorized to delete this booking"
            });
        }

        // Prevent deletion if refund is pending
        if (booking.refundStatus === 'pending') {
            return res.json({
                success: false,
                message: "Cannot remove booking while refund is pending. Please wait for refund to be processed (3-4 working days)."
            });
        }

        // Delete the booking
        await Booking.findByIdAndDelete(id);

        console.log('Booking deleted:', id);

        res.json({
            success: true,
            message: "Booking removed successfully"
        });
    } catch (error) {
        console.error('Error deleting booking:', error);
        res.json({
            success: false,
            message: "Failed to delete booking"
        });
    }
}
