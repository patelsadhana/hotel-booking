
const About = () => {
    const reviews = [
        {
            id: 1,
            name: "Sarah Johnson",
            role: "Business Traveler",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
            content: "The booking process was incredibly smooth. I found a premium room in minutes, and the actual stay exceeded all expectations!",
            rating: 5
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Family Vacation",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
            content: "Best hotel booking site I've used. The room details are accurate, and the customer support for my refund was handled professionally.",
            rating: 5
        },
        {
            id: 3,
            name: "Emma Wilson",
            role: "Solo Explorer",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
            content: "I love the wide variety of hotels listed here. From budget-friendly to ultra-luxury, there's something for everyone!",
            rating: 4
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920"
                        alt="Luxury Hotel"
                        className="w-full h-full object-cover brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg font-playfair animate-fade-in-up">
                        Your Gateway to <span className="text-indigo-400">Luxury Stay</span>
                    </h1>
                    <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md">
                        We redefine the art of hospitality, connecting you with the world's most exquisite stays at the click of a button.
                    </p>
                </div>
            </section>

            {/* System Details */}
            <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <h2 className="text-4xl font-bold text-gray-900 font-playfair">
                            Seamless Booking, <br />
                            <span className="text-indigo-600">Infinite Memories</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Our system is designed with a single goal: to make your travel planning as relaxing as the vacation itself.
                            Built on cutting-edge technology, our platform offers real-time availability, secure
                            instant payments, and a transparent refund policy.
                        </p>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 shadow-sm transition-transform hover:scale-105">
                                <div className="text-3xl mb-2">⚡</div>
                                <h3 className="font-bold text-gray-900">Instant Booking</h3>
                                <p className="text-sm text-gray-500 text-pretty">No more waiting. Your confirmation is immediate.</p>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 shadow-sm transition-transform hover:scale-105">
                                <div className="text-3xl mb-2">🛡️</div>
                                <h3 className="font-bold text-gray-900">Secure Payments</h3>
                                <p className="text-sm text-gray-500 text-pretty">Encrypted transactions for your peace of mind.</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
                            alt="Booking Experience"
                            className="rounded-3xl shadow-2xl z-10 relative"
                        />
                        <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-indigo-600 rounded-3xl -z-0 opacity-10 animate-pulse"></div>
                    </div>
                </div>
            </section>

            {/* Hotels & Rooms Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">World-Class Accommodations</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            From urban boutique hotels to coastal retreats, we curate the finest selections for every type of traveler.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg group">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800"
                                    alt="Premium Rooms"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl font-bold mb-3">Premium Rooms</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    Experience luxury with our hand-picked suites featuring panoramic views and top-tier amenities.
                                </p>
                                <div className="flex gap-2">
                                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Wi-Fi</span>
                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">Mini Bar</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg group">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=800"
                                    alt="Fine Dining"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl font-bold mb-3">Hotel Services</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    Enjoy 24/7 concierge, world-class spas, and gourmet dining experiences at our partner hotels.
                                </p>
                                <div className="flex gap-2">
                                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">Spa</span>
                                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">Dining</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg group">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800"
                                    alt="Business Center"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl font-bold mb-3">Smart Spaces</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    Designed for the modern nomad. High-speed connectivity and functional designs for work and play.
                                </p>
                                <div className="flex gap-2">
                                    <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">Workstation</span>
                                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">Networking</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Client Reviews Section */}
            <section className="py-20 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">What Our Guests Say</h2>
                        <p className="text-gray-600">The stories of thousands of travelers who found their perfect home away from home.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {reviews.map((review) => (
                            <div key={review.id} className="p-8 bg-white rounded-3xl border border-gray-100 shadow-xl relative mt-8">
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg object-cover"
                                    />
                                </div>
                                <div className="text-center mt-8">
                                    <div className="flex justify-center mb-4">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <span key={i} className="text-yellow-400 text-xl">★</span>
                                        ))}
                                    </div>
                                    <p className="text-gray-700 italic mb-6">"{review.content}"</p>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{review.name}</h4>
                                        <p className="text-xs text-indigo-600 font-semibold tracking-wider uppercase">{review.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[3rem] p-12 text-center text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-purple-400 opacity-10 rounded-full blur-3xl"></div>

                    <h2 className="text-4xl font-bold mb-6 relative z-10">Start Your Journey Today</h2>
                    <p className="text-indigo-100 mb-8 max-w-xl mx-auto relative z-10">
                        Join over 50,000 satisfied travelers and book your next dream destination now.
                    </p>
                    <a
                        href="/hotels"
                        className="inline-block px-10 py-4 bg-white text-indigo-600 rounded-full font-bold shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative z-10"
                    >
                        Explore Hotels
                    </a>
                </div>
            </section>

            {/* Simple Footer Text */}
            <div className="py-10 text-center border-t border-gray-100">
                <p className="text-gray-400 text-sm">© 2026 Wanderlust Haven. All rights reserved.</p>
            </div>
        </div>
    );
};

export default About;
