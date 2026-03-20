import { useState } from 'react';
import toast from 'react-hot-toast';
import Loading from './Loading';

const PaymentModal = ({ booking, onClose, onPaymentSuccess }) => {
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: ''
    });

    const handlePayment = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 2000));

            toast.success('Payment successful! Your booking is confirmed.');
            onPaymentSuccess(booking._id);
            onClose();
        } catch (error) {
            toast.error('Payment failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];

        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }

        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}>
            {isProcessing && <Loading fullScreen text="Verifying Payment..." />}
            <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>

                {/* Header */}
                <div className="relative bg-gradient-to-r from-indigo-600 to-blue-600 p-8 text-white">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <h2 className="text-3xl font-playfair font-bold mb-2">Complete Payment</h2>
                    <p className="text-indigo-100">Secure payment for your booking</p>
                </div>

                {/* Content */}
                <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
                    {/* Booking Summary */}
                    <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                        <h3 className="font-bold text-lg mb-4">Booking Summary</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Hotel:</span>
                                <span className="font-semibold">{booking.hotel?.name || 'Hotel Name'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Room:</span>
                                <span className="font-semibold">{booking.room?.roomType || 'Room Type'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Guests:</span>
                                <span className="font-semibold">{booking.guests}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Check-in:</span>
                                <span className="font-semibold">{new Date(booking.checkInDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Check-out:</span>
                                <span className="font-semibold">{new Date(booking.checkOutDate).toLocaleDateString()}</span>
                            </div>
                            <div className="border-t pt-2 mt-2 flex justify-between text-lg">
                                <span className="font-bold">Total Amount:</span>
                                <span className="font-bold text-indigo-600">${booking.totalPrice}</span>
                            </div>
                        </div>
                    </div>

                    {/* Payment Method Selection */}
                    <div className="mb-6">
                        <h3 className="font-bold text-lg mb-4">Payment Method</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <button
                                type="button"
                                onClick={() => setPaymentMethod('card')}
                                className={`p-4 rounded-xl border-2 transition-all ${paymentMethod === 'card'
                                    ? 'border-indigo-600 bg-indigo-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="text-center">
                                    <div className="text-2xl mb-2">💳</div>
                                    <div className="text-sm font-semibold">Card</div>
                                </div>
                            </button>
                            <button
                                type="button"
                                onClick={() => setPaymentMethod('upi')}
                                className={`p-4 rounded-xl border-2 transition-all ${paymentMethod === 'upi'
                                    ? 'border-indigo-600 bg-indigo-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="text-center">
                                    <div className="text-2xl mb-2">📱</div>
                                    <div className="text-sm font-semibold">UPI</div>
                                </div>
                            </button>
                            <button
                                type="button"
                                onClick={() => setPaymentMethod('payAtHotel')}
                                className={`p-4 rounded-xl border-2 transition-all ${paymentMethod === 'payAtHotel'
                                    ? 'border-indigo-600 bg-indigo-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="text-center">
                                    <div className="text-2xl mb-2">🏨</div>
                                    <div className="text-sm font-semibold">Pay at Hotel</div>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <form onSubmit={handlePayment}>
                        {paymentMethod === 'card' && (
                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Card Number</label>
                                    <input
                                        type="text"
                                        value={cardDetails.cardNumber}
                                        onChange={(e) => setCardDetails({
                                            ...cardDetails,
                                            cardNumber: formatCardNumber(e.target.value)
                                        })}
                                        placeholder="1234 5678 9012 3456"
                                        maxLength="19"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Cardholder Name</label>
                                    <input
                                        type="text"
                                        value={cardDetails.cardholderName}
                                        onChange={(e) => setCardDetails({
                                            ...cardDetails,
                                            cardholderName: e.target.value
                                        })}
                                        placeholder="John Doe"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                                        <input
                                            type="text"
                                            value={cardDetails.expiryDate}
                                            onChange={(e) => setCardDetails({
                                                ...cardDetails,
                                                expiryDate: e.target.value
                                            })}
                                            placeholder="MM/YY"
                                            maxLength="5"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">CVV</label>
                                        <input
                                            type="text"
                                            value={cardDetails.cvv}
                                            onChange={(e) => setCardDetails({
                                                ...cardDetails,
                                                cvv: e.target.value.replace(/\D/g, '')
                                            })}
                                            placeholder="123"
                                            maxLength="3"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {paymentMethod === 'upi' && (
                            <div className="mb-6">
                                <label className="block text-sm font-semibold mb-2">UPI ID</label>
                                <input
                                    type="text"
                                    placeholder="yourname@upi"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>
                        )}

                        {paymentMethod === 'payAtHotel' && (
                            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                                <p className="text-sm text-yellow-800">
                                    <strong>Note:</strong> You can pay at the hotel during check-in. Your booking will be confirmed, but marked as unpaid.
                                </p>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isProcessing}
                            className={`w-full py-4 rounded-xl font-bold text-white transition-all ${isProcessing
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 shadow-lg hover:shadow-xl'
                                }`}
                        >
                            {isProcessing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Processing...
                                </span>
                            ) : (
                                `Pay $${booking.totalPrice}`
                            )}
                        </button>
                    </form>

                    {/* Security Badge */}
                    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        <span>Secured by 256-bit SSL encryption</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;
