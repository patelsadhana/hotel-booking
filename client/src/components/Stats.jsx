
const Stats = () => {
    const stats = [
        { label: 'Happy Guests', value: '50K+', icon: '😊' },
        { label: 'Luxury Hotels', value: '150+', icon: '🏨' },
        { label: 'Global Cities', value: '40+', icon: '🌍' },
        { label: 'Awards Won', value: '12', icon: '🏆' },
    ];

    return (
        <div className="bg-white py-12 border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 md:px-16 lg:px-24">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group cursor-default">
                            <div className="text-4xl mb-2 transition-transform duration-300 group-hover:scale-125 inline-block">
                                {stat.icon}
                            </div>
                            <div className="text-3xl font-bold text-gray-900 font-playfair">{stat.value}</div>
                            <div className="text-sm text-gray-500 uppercase tracking-widest mt-1 font-medium italic">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Stats;
