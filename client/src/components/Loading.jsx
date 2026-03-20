
const Loading = ({ fullScreen = false, text = "Loading..." }) => {
    return (
        <div className={`${fullScreen ? 'fixed inset-0 z-[9999] bg-white/80 backdrop-blur-md' : 'w-full py-20'} flex flex-col items-center justify-center transition-all duration-500`}>
            <div className="relative">
                {/* Animated Rings */}
                <div className="w-16 h-16 border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute top-0 left-0 w-16 h-16 border-4 border-t-indigo-600 rounded-full animate-spin"></div>

                {/* Pulsing Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-600 rounded-full animate-pulse shadow-[0_0_15px_rgba(79,70,229,0.5)]"></div>
            </div>

            {/* Loading Text */}
            <p className="mt-6 text-indigo-900 font-semibold tracking-widest text-sm uppercase animate-pulse">
                {text}
            </p>

            {/* Decorative Dots */}
            <div className="flex gap-1 mt-2">
                <div className="w-1 h-1 bg-indigo-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1 h-1 bg-indigo-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1 h-1 bg-indigo-300 rounded-full animate-bounce"></div>
            </div>
        </div>
    );
};

export default Loading;
