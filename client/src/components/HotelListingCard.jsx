import { useState } from 'react';
import { assets } from '../assets/assets';

// Card style configurations for each hotel with image arrays
const cardStyles = [
    {
        containerClass: "bg-gradient-to-br from-slate-900 to-slate-700 text-white",
        cityBadge: "bg-amber-400 text-slate-900 font-black",
        titleClass: "text-white",
        descClass: "text-slate-200",
        locationClass: "text-slate-300",
        badgeClass: "bg-amber-400/20 text-amber-300 border-amber-400/30",
        priceColor: "text-amber-400",
        buttonClass: "bg-amber-400 hover:bg-amber-500 text-slate-900",
        price: "$450",
        features: ["5-Star", "Skyline", "Luxury", "VIP"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-cyan-50 to-blue-100",
        cityBadge: "bg-blue-600 text-white",
        titleClass: "text-blue-900",
        descClass: "text-blue-700",
        locationClass: "text-blue-500",
        badgeClass: "bg-blue-500/20 text-blue-700 border-blue-400/40",
        priceColor: "text-blue-900",
        buttonClass: "bg-blue-600 hover:bg-blue-700 text-white",
        price: "$380",
        features: ["Beachfront", "Spa", "Pool", "Diving"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200",
            "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-emerald-50 to-green-100",
        cityBadge: "bg-green-700 text-white",
        titleClass: "text-green-900",
        descClass: "text-green-700",
        locationClass: "text-green-600",
        badgeClass: "bg-green-500/20 text-green-800 border-green-400/40",
        priceColor: "text-green-900",
        buttonClass: "bg-green-700 hover:bg-green-800 text-white",
        price: "$320",
        features: ["Eco-Friendly", "Garden", "Organic", "Quiet"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200",
            "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200",
            "https://images.unsplash.com/photo-1529290130-4ca3753253ae?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-purple-50 to-violet-100",
        cityBadge: "bg-purple-600 text-white",
        titleClass: "text-purple-900",
        descClass: "text-purple-700",
        locationClass: "text-purple-500",
        badgeClass: "bg-purple-500/20 text-purple-800 border-purple-400/40",
        priceColor: "text-purple-900",
        buttonClass: "bg-purple-600 hover:bg-purple-700 text-white",
        price: "$420",
        features: ["Rooftop", "Tech", "Modern", "City"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1200",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200",
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-teal-50 to-cyan-100",
        cityBadge: "bg-teal-600 text-white",
        titleClass: "text-teal-900",
        descClass: "text-teal-700",
        locationClass: "text-teal-500",
        badgeClass: "bg-teal-500/20 text-teal-800 border-teal-400/40",
        priceColor: "text-teal-900",
        buttonClass: "bg-teal-600 hover:bg-teal-700 text-white",
        price: "$550",
        features: ["Overwater", "Private", "Luxury", "Beach"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1200",
            "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200",
            "https://images.unsplash.com/photo-1506929197414-43208759d7bd?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-gray-100 to-slate-200",
        cityBadge: "bg-slate-700 text-white",
        titleClass: "text-slate-900",
        descClass: "text-slate-700",
        locationClass: "text-slate-500",
        badgeClass: "bg-slate-500/20 text-slate-800 border-slate-400/40",
        priceColor: "text-slate-900",
        buttonClass: "bg-slate-700 hover:bg-slate-800 text-white",
        price: "$390",
        features: ["Mountain", "Ski", "Cozy", "Alpine"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=1200",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200",
            "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-orange-50 to-amber-100",
        cityBadge: "bg-orange-600 text-white",
        titleClass: "text-orange-900",
        descClass: "text-orange-700",
        locationClass: "text-orange-600",
        badgeClass: "bg-orange-500/20 text-orange-800 border-orange-400/40",
        priceColor: "text-orange-900",
        buttonClass: "bg-orange-600 hover:bg-orange-700 text-white",
        price: "$340",
        features: ["Riad", "Traditional", "Exotic", "Spa"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1549294413-26f195200c16?q=80&w=1200",
            "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200",
            "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-rose-50 to-pink-100",
        cityBadge: "bg-rose-600 text-white",
        titleClass: "text-rose-900",
        descClass: "text-rose-700",
        locationClass: "text-rose-500",
        badgeClass: "bg-rose-500/20 text-rose-800 border-rose-400/40",
        priceColor: "text-rose-900",
        buttonClass: "bg-rose-600 hover:bg-rose-700 text-white",
        price: "$480",
        features: ["Historic", "Elegant", "Art", "Culture"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1551882547-ff43c33f7835?q=80&w=1200",
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200",
            "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-lime-50 to-green-100",
        cityBadge: "bg-lime-700 text-white",
        titleClass: "text-lime-900",
        descClass: "text-lime-800",
        locationClass: "text-lime-600",
        badgeClass: "bg-lime-500/20 text-lime-900 border-lime-400/40",
        priceColor: "text-lime-900",
        buttonClass: "bg-lime-700 hover:bg-lime-800 text-white",
        price: "$360",
        features: ["Jungle", "Villa", "Nature", "Yoga"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
            "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1200",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200"
        ]
    },
    {
        containerClass: "bg-gradient-to-br from-sky-50 to-indigo-100",
        cityBadge: "bg-sky-600 text-white",
        titleClass: "text-sky-900",
        descClass: "text-sky-700",
        locationClass: "text-sky-500",
        badgeClass: "bg-sky-500/20 text-sky-800 border-sky-400/40",
        priceColor: "text-sky-900",
        buttonClass: "bg-sky-600 hover:bg-sky-700 text-white",
        price: "$410",
        features: ["Nordic", "Design", "Harbor", "Aurora"],
        fallbackImages: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200"
        ]
    }
];

// Amenity Icons Component
const AmenityIcon = ({ type }) => {
    const icons = {
        "5-Star": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ),
        "Skyline": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        "Luxury": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
            </svg>
        ),
        "VIP": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
        ),
        "Beachfront": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
        ),
        "Spa": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
        ),
        "Pool": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
            </svg>
        ),
        "Diving": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        "Eco-Friendly": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
            </svg>
        ),
        "Garden": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.5 2a3.5 3.5 0 101.665 6.58L8.585 10l-1.42 1.42a3.5 3.5 0 101.414 1.414l8.128-8.127a1 1 0 00-1.414-1.414L10 8.586l-1.42-1.42A3.5 3.5 0 005.5 2zM4 5.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm0 9a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" clipRule="evenodd" />
            </svg>
        ),
        "Organic": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
        ),
        "Quiet": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
            </svg>
        ),
        "Rooftop": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
        "Tech": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
            </svg>
        ),
        "Modern": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
        ),
        "City": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        "Overwater": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
        ),
        "Private": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
        ),
        "Beach": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
        ),
        "Mountain": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
        ),
        "Ski": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738.695a1 1 0 01-.894 1.789l-2.474-1.237-1.12 4.478A2.5 2.5 0 0110 15.5v.5a1 1 0 11-2 0v-.5a.5.5 0 01.5-.5h.5a1 1 0 000-2H9a3.5 3.5 0 01-3.427-2.736l-1.12-4.478-2.474 1.237a1 1 0 11-.894-1.789l1.738-.695-1.233-.616a1 1 0 11.894-1.79l1.599.8L9 4.323V3a1 1 0 011-1z" />
            </svg>
        ),
        "Cozy": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
        ),
        "Alpine": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
        "Riad": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
            </svg>
        ),
        "Traditional": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
        ),
        "Exotic": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
        ),
        "Historic": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
        ),
        "Elegant": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
            </svg>
        ),
        "Art": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
        ),
        "Culture": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
        ),
        "Jungle": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
            </svg>
        ),
        "Villa": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
        "Nature": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
            </svg>
        ),
        "Yoga": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" />
            </svg>
        ),
        "Nordic": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
        "Design": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
            </svg>
        ),
        "Harbor": (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
        ),
        "Aurora": (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
        )
    };

    return icons[type] || null;
};

const HotelListingCard = ({ hotel, onClick, index = 0 }) => {
    const style = cardStyles[index % cardStyles.length];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = hotel.images && hotel.images.length > 0 ? hotel.images : style.fallbackImages;

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div
            onClick={() => onClick(hotel)}
            className={`${style.containerClass} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer border border-transparent hover:scale-[1.02] flex flex-col h-full`}
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={images[currentImageIndex]}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = style.fallbackImages[0];
                    }}
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prevImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Image Indicators */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                            {images.map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`h-1.5 rounded-full transition-all ${idx === currentImageIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50'
                                        }`}
                                />
                            ))}
                        </div>
                    </>
                )}

                <div className={`absolute top-4 right-4 ${style.cityBadge} backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg text-xs uppercase tracking-wider`}>
                    {hotel.city}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-3">
                    <h3 className={`text-2xl font-playfair font-bold ${style.titleClass} leading-tight`}>{hotel.name}</h3>
                    <div className="flex items-center gap-1 text-amber-500 shrink-0">
                        <img src={assets.starIconFilled} className="w-4 h-4" alt="" />
                        <span className="text-sm font-bold">
                            {hotel.rating && hotel.rating > 0 ? hotel.rating : (4.1 + (index % 9) * 0.1).toFixed(1)}
                        </span>
                    </div>
                </div>

                <p className={`${style.descClass} text-sm mb-4 line-clamp-2 leading-relaxed`}>
                    {hotel.description || "Discover luxury and comfort at our premium location."}
                </p>

                <div className={`flex items-center gap-2 ${style.locationClass} text-[10px] mb-4 font-medium`}>
                    <img src={assets.locationIcon} className="w-2.5 h-2.5" alt="" />
                    <span className="truncate">{hotel.address}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                    {style.features.map((feat, i) => (
                        <span key={i} className={`px-2.5 py-1 ${style.badgeClass} text-[9px] font-bold rounded-lg uppercase tracking-widest border flex items-center gap-1.5`}>
                            <AmenityIcon type={feat} />
                            {feat}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-dashed border-current/20 mt-auto">
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-black tracking-[0.1em] mb-1 opacity-60">From</span>
                        <div className="flex items-baseline gap-1">
                            <span className={`text-3xl font-black ${style.priceColor} leading-none`}>{style.price}</span>
                            <span className="text-[10px] font-medium opacity-60 lowercase italic">/ {hotel.priceType || 'night'}</span>
                        </div>
                    </div>
                    <button
                        className={`${style.buttonClass} px-6 py-3 rounded-xl text-[10px] font-black transition-all duration-300 shadow-lg hover:shadow-xl uppercase tracking-widest`}
                    >
                        Explore
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HotelListingCard;
