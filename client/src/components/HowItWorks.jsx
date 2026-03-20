import Title from './Title';

const HowItWorks = () => {
    const steps = [
        {
            title: 'Find Your Stay',
            description: 'Enter your destination, dates, and number of guests to browse our curated collection.',
            icon: '🔍',
            color: 'bg-blue-50 text-blue-600'
        },
        {
            title: 'Choose a Room',
            description: 'Review detailed photos, amenities, and reviews to find the perfect space for your needs.',
            icon: '🛌',
            color: 'bg-purple-50 text-purple-600'
        },
        {
            title: 'Book Instantly',
            description: 'Secure your stay with a quick and safe payment process. Get your confirmation immediately.',
            icon: '💳',
            color: 'bg-green-50 text-green-600'
        },
        {
            title: 'Enjoy Your Trip',
            description: 'Pack your bags and enjoy a seamless check-in experience at your dream destination.',
            icon: '✨',
            color: 'bg-yellow-50 text-yellow-600'
        }
    ];

    return (
        <section className="py-20 px-4 md:px-16 lg:px-24 xl:px-32 bg-white">
            <Title
                title="Your Journey Starts Here"
                subTitle="Experience the most seamless hotel booking process ever designed. Just four simple steps to your dream vacation."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mt-20 relative">
                {/* Connection Line (Hidden on mobile) */}
                <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -z-0"></div>

                {steps.map((step, index) => (
                    <div key={index} className="relative z-10 flex flex-col items-center text-center group">
                        <div className={`w-20 h-20 ${step.color} rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-sm border border-white transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl`}>
                            {step.icon}
                        </div>
                        <div className="absolute -top-4 -right-2 bg-white border border-gray-100 shadow-sm w-10 h-10 rounded-full flex items-center justify-center font-bold text-gray-400">
                            {index + 1}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
