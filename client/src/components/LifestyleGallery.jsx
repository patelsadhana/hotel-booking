import Title from './Title';

const LifestyleGallery = () => {
    const images = [
        { url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=600', span: 'col-span-2 row-span-2', label: 'Luxury Dining' },
        { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=600', span: 'col-span-1 row-span-1', label: 'Tropical Pool' },
        { url: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=600', span: 'col-span-1 row-span-1', label: 'City Views' },
        { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600', span: 'col-span-1 row-span-2', label: 'Beach Sunset' },
        { url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=600', span: 'col-span-1 row-span-1', label: 'Cozy Suites' },
    ];

    return (
        <section className="py-20 px-4 md:px-16 lg:px-24 bg-white">
            <Title
                title="Live the Experience"
                subTitle="Don't just travel. Live, explore, and create memories that last a lifetime in our handpicked exclusive destinations."
            />

            <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 md:grid-rows-2 gap-4 mt-16 h-[600px] md:h-[500px]">
                {images.map((img, index) => (
                    <div
                        key={index}
                        className={`${img.span} relative group overflow-hidden rounded-3xl shadow-lg`}
                    >
                        <img
                            src={img.url}
                            alt={img.label}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                            <span className="text-white font-playfair text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                {img.label}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default LifestyleGallery;
