
const Partners = () => {
    const partners = [
        { name: 'Hilton', logo: '🏨' },
        { name: 'Marriott', logo: '🏘️' },
        { name: 'Hyatt', logo: '🏢' },
        { name: 'InterContinental', logo: '🏦' },
        { name: 'Four Seasons', logo: '🏰' },
        { name: 'Mandarin Oriental', logo: '🏛️' },
    ];

    return (
        <div className="bg-slate-50 py-16">
            <div className="max-w-7xl mx-auto px-4 md:px-16 lg:px-24">
                <p className="text-center text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-10">
                    Trusted by Global Hotel Chains
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale group hover:grayscale-0 transition-all duration-500">
                    {partners.map((partner, index) => (
                        <div key={index} className="flex items-center gap-2 transition-all hover:opacity-100 hover:scale-110 cursor-default">
                            <span className="text-3xl">{partner.logo}</span>
                            <span className="font-playfair font-bold text-xl text-gray-600">{partner.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Partners;
