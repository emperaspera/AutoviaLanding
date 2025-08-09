import React, { useState, useEffect } from 'react';
import { Globe, ArrowRight, Check, TrendingUp, Shield, Clock, Star } from 'lucide-react';

// Replace with your actual Google Analytics Measurement ID
const GA_MEASUREMENT_ID = 'G-CBF5GKR3EN'; // Your actual ID

// Translations
const translations = {
    ka: { // Georgian
        // Navigation
        comingSoon: "მალე მოვა",

        // Hero section
        announcementText: "შეზღუდული ადრეული წვდომა",
        mainHeading: "ავტომობილების ვაჭრობის",
        mainHeadingHighlight: "მომავალი",
        subtitle: "შემოუერთდით ექსკლუზიურ ბაზარს, სადაც პრემიუმ ავტომობილები აღმოჩნდება რჩეული აუქციონების მეშვეობით დახვეწილ მყიდველებთან.",

        // Email capture
        reserveAccess: "დაჯავშნეთ თქვენი VIP+ წვდომა",
        spotsLeft: "ადგილი დარჩა",
        emailPlaceholder: "შეიყვანეთ თქვენი ელ-ფოსტა",
        joinWaitlist: "შემოუერთდი ლოდინის სიას",
        securingSpot: "თქვენი ადგილის უზრუნველყოფა...",

        // Benefits
        benefit1: "უფასო VIP+ სტატუსი პირველი 500 წევრისთვის",
        benefit2: "ნულოვანი პლატფორმის გადასახადები 6+ თვე",
        benefit3: "ექსკლუზიური Autovia კოლექციონერის კომპლექტი",

        // Features
        liveAuctions: "ლაივ აუქციონები",
        liveAuctionsDesc: "რეალურ დროში ბიდინგი დამოწმებულ ავტომობილებზე",
        secureTrading: "უსაფრთხო ვაჭრობა",
        secureTradingDesc: "დაცული ტრანზაქციები & დამოწმებული გამყიდველები",
        quickDeals: "სწრაფი გარიგებები",
        quickDealsDesc: "სიისგან გაყიდვამდე 48 საათში",
        premiumService: "პრემიუმ სერვისი",
        premiumServiceDesc: "თეთრი ხელთათმანებით მხარდაჭერა ყველა ტრანზაქციისთვის",

        // Trust indicators
        expectedLaunch: "მოსალოდნელი ლონჩი: Q2 2025",
        bankSecurity: "🔒 ბანკის დონის უსაფრთხოება",
        mobileApps: "📱 iOS & Android აპები",
        nationwide: "🌎 ქვეყნის მასშტაბით გაშლა",

        // Success state
        welcomeTitle: "კეთილი იყოს თქვენი მობრძანება Autovia-ში",
        accessSecured: "თქვენი VIP+ წვდომა უზრუნველყოფილია.",
        notifyEmail: "ჩვენ გაგაცნობებთ ლონჩის დროს მისამართზე",
        yourBenefits: "თქვენი უპირატესობები:",
        freeVipStatus: "უფასო VIP+ სტატუსი",
        freeVipDesc: "პრიორიტეტული წვდომა ყველა პლატფორმის ფუნქციაზე",
        feeFreePeriod: "6+ თვე უფასოდ",
        feeFreeDesc: "არანაირი პლატფორმის გადასახადები ტრანზაქციებზე",
        collectorsKit: "ექსკლუზიური კოლექციონერის კომპლექტი",
        collectorsKitDesc: "შეზღუდული რაოდენობის Autovia ნივთები",
        earlyAccess: "ადრეული წვდომა",
        earlyAccessDesc: "იყავით პირველი რომ განათავსოთ და ბიდი გაუწიოთ პრემიუმ ავტომობილებს",
        thankYou: "მადლობა რომ გჯერათ ავტომობილების ვაჭრობის მომავალი."
    },

    ru: { // Russian
        // Navigation
        comingSoon: "Скоро",

        // Hero section
        announcementText: "Ограниченный ранний доступ",
        mainHeading: "Будущее",
        mainHeadingHighlight: "Автоторговли",
        subtitle: "Присоединяйтесь к эксклюзивной площадке, где премиальные автомобили встречаются с искушенными покупателями через кураторские аукционы.",

        // Email capture
        reserveAccess: "Забронируйте VIP+ доступ",
        spotsLeft: "мест осталось",
        emailPlaceholder: "Введите ваш email",
        joinWaitlist: "Присоединиться к листу ожидания",
        securingSpot: "Резервируем ваше место...",

        // Benefits
        benefit1: "Бесплатный VIP+ статус для первых 500 участников",
        benefit2: "Нулевые комиссии платформы на 6+ месяцев",
        benefit3: "Эксклюзивный набор коллекционера Autovia",

        // Features
        liveAuctions: "Живые аукционы",
        liveAuctionsDesc: "Торги в реальном времени на проверенные автомобили",
        secureTrading: "Безопасная торговля",
        secureTradingDesc: "Защищенные транзакции и проверенные продавцы",
        quickDeals: "Быстрые сделки",
        quickDealsDesc: "От размещения до продажи за 48 часов",
        premiumService: "Премиум сервис",
        premiumServiceDesc: "Белые перчатки поддержки для каждой транзакции",

        // Trust indicators
        expectedLaunch: "Ожидаемый запуск: Q2 2025",
        bankSecurity: "🔒 Банковская безопасность",
        mobileApps: "📱 iOS & Android приложения",
        nationwide: "🌎 Общенациональное покрытие",

        // Success state
        welcomeTitle: "Добро пожаловать в Autovia",
        accessSecured: "Ваш VIP+ доступ зарезервирован.",
        notifyEmail: "Мы уведомим вас при запуске на",
        yourBenefits: "Ваши преимущества:",
        freeVipStatus: "Бесплатный VIP+ статус",
        freeVipDesc: "Приоритетный доступ ко всем функциям платформы",
        feeFreePeriod: "6+ месяцев без комиссий",
        feeFreeDesc: "Никаких комиссий платформы за транзакции",
        collectorsKit: "Эксклюзивный набор коллекционера",
        collectorsKitDesc: "Ограниченная серия товаров Autovia",
        earlyAccess: "Ранний доступ",
        earlyAccessDesc: "Будьте первыми в размещении и торгах за премиальные автомобили",
        thankYou: "Спасибо за веру в будущее автоторговли."
    },

    en: { // English
        // Navigation
        comingSoon: "Coming Soon",

        // Hero section
        announcementText: "Limited Early Access",
        mainHeading: "The Future of",
        mainHeadingHighlight: "Car Trading",
        subtitle: "Join the exclusive marketplace where premium vehicles meet sophisticated buyers through curated auctions.",

        // Email capture
        reserveAccess: "Reserve Your VIP+ Access",
        spotsLeft: "spots left",
        emailPlaceholder: "Enter your email",
        joinWaitlist: "Join Waitlist",
        securingSpot: "Securing Your Spot...",

        // Benefits
        benefit1: "Free VIP+ status listings for first 500 members",
        benefit2: "Zero platform fees for 6+ months",
        benefit3: "Exclusive Autovia collectors kit",

        // Features
        liveAuctions: "Live Auctions",
        liveAuctionsDesc: "Real-time bidding on verified vehicles",
        secureTrading: "Secure Trading",
        secureTradingDesc: "Protected transactions & verified sellers",
        quickDeals: "Quick Deals",
        quickDealsDesc: "From listing to sale in 48 hours",
        premiumService: "Premium Service",
        premiumServiceDesc: "White-glove support for every transaction",

        // Trust indicators
        expectedLaunch: "Expected Launch: Q2 2025",
        bankSecurity: "🔒 Bank-level Security",
        mobileApps: "📱 iOS & Android Apps",
        nationwide: "🌎 Nationwide Coverage",

        // Success state
        welcomeTitle: "Welcome to Autovia",
        accessSecured: "Your VIP+ access has been secured.",
        notifyEmail: "We'll notify you when we launch at",
        yourBenefits: "Your Benefits:",
        freeVipStatus: "Free VIP+ Status",
        freeVipDesc: "Priority access to all platform features",
        feeFreePeriod: "6+ Months Fee-Free",
        feeFreeDesc: "No platform fees on any transactions",
        collectorsKit: "Exclusive Collectors Kit",
        collectorsKitDesc: "Limited edition Autovia merchandise",
        earlyAccess: "Early Access",
        earlyAccessDesc: "Be first to list and bid on premium vehicles",
        thankYou: "Thank you for believing in the future of car trading."
    }
};

// Language options
const languages = [
    { code: 'ka', name: 'ქართული', flag: '🇬🇪' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' }
];

// Analytics utility functions
const initializeAnalytics = (measurementId) => {
    // Create the gtag script element
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    // Initialize dataLayer and gtag function
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }

    // Make gtag available globally
    window.gtag = gtag;

    // Configure gtag
    gtag('js', new Date());
    gtag('config', measurementId);
};

const trackEvent = (eventName, parameters = {}) => {
    try {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
            window.gtag('event', eventName, parameters);
            console.log('✅ Analytics Event Tracked:', eventName, parameters);
        } else {
            console.log('⚠️ Google Analytics not loaded yet. Event:', eventName, parameters);
        }
    } catch (error) {
        console.error('❌ Analytics tracking error:', error);
    }
};

const trackPageView = (pageTitle, pageLocation) => {
    trackEvent('page_view', {
        page_title: pageTitle,
        page_location: pageLocation
    });
};

export default function CarMarketplaceLanding() {
    const [currentLanguage, setCurrentLanguage] = useState('ka');
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [spotsLeft, setSpotsLeft] = useState(323);
    const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
    const t = translations[currentLanguage];
    // Initialize Google Analytics
    useEffect(() => {
        initializeAnalytics(GA_MEASUREMENT_ID);

        // Track page view after a short delay
        setTimeout(() => {
            trackPageView('Autovia Landing Page', window.location.href);
        }, 1500);
    }, []);

    // Subtle countdown animation
    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setSpotsLeft(prev => {
    //             if (prev > 23) {
    //                 return prev - 1;
    //             }
    //             return prev;
    //         });
    //     }, 45000);
    //     return () => clearInterval(interval);
    // }, []);

    const sendEmailNotification = async (userEmail) => {
        // IMPORTANT: Replace these with your actual EmailJS credentials
        const EMAIL_SERVICE_ID = 'service_kuddfri'; // Replace with your EmailJS service ID
        const EMAIL_TEMPLATE_ID = 'template_t505akm'; // Replace with your EmailJS template ID
        const EMAIL_PUBLIC_KEY = 'kFMMWNpwwBRXtB9Kq'; // Replace with your EmailJS public key

        // Replace this with your actual email where you want to receive notifications
        const YOUR_EMAIL = 'Elvin.x2005@gmail.com'; // Change this to your Gmail address

        // Template parameters that will be sent to your email
        const templateParams = {
            to_email: YOUR_EMAIL, // Your email where you'll receive notifications
            user_email: userEmail, // The user who signed up
            spots_remaining: spotsLeft - 1,
            timestamp: new Date().toLocaleString(),
        };

        try {
            // Initialize EmailJS (only needed once)
            if (typeof window !== 'undefined' && window.emailjs) {
                window.emailjs.init(EMAIL_PUBLIC_KEY);

                // Send the email
                const response = await window.emailjs.send(
                    EMAIL_SERVICE_ID,
                    EMAIL_TEMPLATE_ID,
                    templateParams
                );

                console.log('Email sent successfully:', response);

                // Track successful email signup
                trackEvent('email_signup_success', {
                    spots_remaining: spotsLeft - 1
                });
            } else {
                console.log('EmailJS not loaded. Add this script tag to your HTML:');
                console.log('<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>');
                console.log('Email would have been sent with:', templateParams);
            }
        } catch (error) {
            console.error('Failed to send email notification:', error);

            // Track email signup error
            trackEvent('email_signup_error', {
                error_message: error.message
            });

            // Still continue with the signup even if email fails
        }
    };

    const handleLanguageChange = (langCode) => {
        setCurrentLanguage(langCode);
        setShowLanguageDropdown(false);

        // Track language change
        trackEvent('language_changed', {
            new_language: langCode,
            previous_language: currentLanguage
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (email) {
            setIsLoading(true);

            // Track signup attempt
            trackEvent('signup_attempt', {
                spots_remaining: spotsLeft
            });

            // Send notification to your email
            await sendEmailNotification(email);

            // Store email (you can add your backend API call here)
            // await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify({ email }) });

            setTimeout(() => {
                setIsSubmitted(true);
                setIsLoading(false);
                setSpotsLeft(prev => Math.max(prev - 1, 0));

                // Track successful signup completion
                trackEvent('signup_complete', {
                    email_domain: email.split('@')[1],
                    spots_remaining: spotsLeft - 1
                });
            }, 1000);
        }
    };

    // Track feature interactions
    const trackFeatureView = (featureName) => {
        trackEvent('feature_viewed', {
            feature_name: featureName
        });
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Premium gradient overlay */}
            <div className="fixed inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>

            {/* Subtle grid pattern */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

            <div className="relative z-10">
                {/* Navigation */}
                <nav className="border-b border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                        <div className="flex justify-between items-center">
                            <div className="text-xl sm:text-2xl font-bold tracking-tight">Autovia</div>

                            <div className="flex items-center gap-4">
                                {/* Language Switcher */}
                                <div className="relative">
                                    <button
                                        onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                                        className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition-all"
                                    >
                                        <Globe className="w-4 h-4"/>
                                        <span className="text-sm">
                                            {languages.find(lang => lang.code === currentLanguage)?.flag}{' '}
                                            {languages.find(lang => lang.code === currentLanguage)?.name}
                                        </span>
                                    </button>

                                    {showLanguageDropdown && (
                                        <div
                                            className="absolute top-full right-0 mt-2 bg-black border border-white/10 rounded-lg shadow-lg min-w-[140px] z-50">
                                            {languages.map((lang) => (
                                                <button
                                                    key={lang.code}
                                                    onClick={() => handleLanguageChange(lang.code)}
                                                    className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-all first:rounded-t-lg last:rounded-b-lg flex items-center gap-2 ${
                                                        currentLanguage === lang.code ? 'bg-white/5 text-white' : 'text-gray-400'
                                                    }`}
                                                >
                                                    <span>{lang.flag}</span>
                                                    <span>{lang.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="text-xs sm:text-sm text-gray-400">{t.comingSoon}</div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-24 pb-16 sm:pb-24 lg:pb-32">
                    <div className="max-w-5xl mx-auto">
                        {!isSubmitted ? (
                            <>
                                {/* Announcement Bar */}
                                <div className="flex justify-center mb-6 sm:mb-8">
                                    <div
                                        className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <span className="text-sm text-gray-300">{t.announcementText}</span>
                                    </div>
                                </div>

                                {/* Main Heading */}
                                <div className="text-center mb-10 sm:mb-12 lg:mb-16">
                                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold tracking-tight mb-4 sm:mb-6 lg:mb-8 px-2 sm:px-4">
                                        {t.mainHeading}
                                        <span
                                            className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-white">
                      {t.mainHeadingHighlight}
                    </span>
                                    </h1>

                                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
                                        {t.subtitle}
                                    </p>
                                </div>

                                {/* Email Capture */}
                                <div className="max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-16 px-4">
                                    <div
                                        className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10">
                                        <div className="mb-6 lg:mb-8">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-base sm:text-lg lg:text-xl font-semibold">{t.reserveAccess}</h3>
                                                <span className="text-xs sm:text-sm text-gray-400">{spotsLeft} {t.spotsLeft}</span>
                                            </div>
                                            <div className="w-full bg-white/10 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-white to-gray-400 h-2 rounded-full transition-all duration-500"
                                                    style={{width: `${(500 - spotsLeft) / 5}%`}}
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="space-y-4 lg:space-y-6">
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder={t.emailPlaceholder}
                                                className="w-full px-4 sm:px-6 py-3 sm:py-4 lg:py-5 bg-black/50 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-all text-sm sm:text-base lg:text-lg"
                                                onKeyPress={(e) => {
                                                    if (e.key === 'Enter' && email) {
                                                        handleSubmit(e);
                                                    }
                                                }}
                                                onFocus={() => trackEvent('email_input_focus')}
                                            />

                                            <button
                                                onClick={handleSubmit}
                                                disabled={isLoading || !email}
                                                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold px-4 sm:px-6 py-4 lg:py-5 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base lg:text-lg shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
                                            >
                                                {isLoading ? (
                                                    <span>{t.securingSpot}</span>
                                                ) : (
                                                    <>
                                                        <span>{t.joinWaitlist}</span>
                                                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"/>
                                                    </>
                                                )}
                                            </button>
                                        </div>

                                        <div className="mt-6 lg:mt-8 space-y-3">
                                            <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-400">
                                                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0"/>
                                                <span>{t.benefit1}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-400">
                                                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0"/>
                                                <span>{t.benefit2}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-400">
                                                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0"/>
                                                <span>{t.benefit3}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Features Grid */}
                                <div
                                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-12 lg:mb-16 px-4">
                                    <div
                                        className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 lg:p-8 hover:bg-white/10 transition-all cursor-pointer group"
                                        onClick={() => trackFeatureView(`${t.liveAuctions}`)}
                                    >
                                        <TrendingUp
                                            className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 mb-3 sm:mb-4 text-gray-400 group-hover:text-white transition-colors"/>
                                        <h3 className="font-semibold mb-2 text-sm sm:text-base lg:text-lg">{t.liveAuctions}</h3>
                                        <p className="text-xs sm:text-sm lg:text-base text-gray-400">{t.liveAuctionsDesc}</p>
                                    </div>

                                    <div
                                        className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 lg:p-8 hover:bg-white/10 transition-all cursor-pointer group"
                                        onClick={() => trackFeatureView(`${t.secureTrading}`)}
                                    >
                                        <Shield
                                            className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 mb-3 sm:mb-4 text-gray-400 group-hover:text-white transition-colors"/>
                                        <h3 className="font-semibold mb-2 text-sm sm:text-base lg:text-lg">{t.secureTrading}</h3>
                                        <p className="text-xs sm:text-sm lg:text-base text-gray-400">{t.secureTradingDesc}</p>
                                    </div>

                                    <div
                                        className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 lg:p-8 hover:bg-white/10 transition-all cursor-pointer group"
                                        onClick={() => trackFeatureView(`${t.quickDeals}`)}
                                    >
                                        <Clock
                                            className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 mb-3 sm:mb-4 text-gray-400 group-hover:text-white transition-colors"/>
                                        <h3 className="font-semibold mb-2 text-sm sm:text-base lg:text-lg">{t.quickDeals}</h3>
                                        <p className="text-xs sm:text-sm lg:text-base text-gray-400">{t.quickDealsDesc}</p>
                                    </div>

                                    <div
                                        className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 lg:p-8 hover:bg-white/10 transition-all cursor-pointer group"
                                        onClick={() => trackFeatureView(`${t.premiumService}`)}
                                    >
                                        <Star
                                            className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 mb-3 sm:mb-4 text-gray-400 group-hover:text-white transition-colors"/>
                                        <h3 className="font-semibold mb-2 text-sm sm:text-base lg:text-lg">{t.premiumService}</h3>
                                        <p className="text-xs sm:text-sm lg:text-base text-gray-400">{t.premiumServiceDesc}</p>
                                    </div>
                                </div>

                                {/* Trust Indicators */}
                                <div className="text-center px-4">
                                    <p className="text-xs sm:text-sm lg:text-base text-gray-500 mb-4">{t.expectedLaunch}</p>
                                    <div
                                        className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 lg:gap-8 text-gray-600">
                                        <span className="text-xs sm:text-sm lg:text-base">{t.bankSecurity}</span>
                                        <span className="text-xs sm:text-sm lg:text-base">{t.mobileApps}</span>
                                        <span className="text-xs sm:text-sm lg:text-base">{t.nationwide}</span>
                                    </div>
                                </div>
                            </>
                        ) : (
                            /* Success State */
                            <div className="text-center max-w-3xl mx-auto px-4">
                                <div className="mb-8">
                                    <div
                                        className="inline-flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 bg-white/10 rounded-full mb-6">
                                        <Check className="w-8 h-8 lg:w-10 lg:h-10 text-green-400"/>
                                    </div>

                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">{t.welcomeTitle}</h2>

                                    <p className="text-lg sm:text-xl lg:text-2xl text-gray-400 mb-2">
                                        {t.accessSecured}
                                    </p>

                                    <p className="text-base sm:text-lg text-gray-500">
                                        {t.notifyEmail} <span className="text-white">{email}</span>.
                                    </p>
                                </div>

                                <div
                                    className="bg-white/5 border border-white/10 rounded-xl p-6 sm:p-8 lg:p-10 text-left">
                                    <h3 className="font-semibold mb-4 lg:mb-6 text-lg lg:text-xl">{t.yourBenefits}</h3>
                                    <div className="space-y-4 lg:space-y-6">
                                        <div className="flex items-start gap-3 lg:gap-4">
                                            <Check className="w-5 h-5 lg:w-6 lg:h-6 text-green-400 mt-0.5"/>
                                            <div>
                                                <p className="font-medium text-base lg:text-lg">{t.freeVipStatus}</p>
                                                <p className="text-sm lg:text-base text-gray-400">{t.freeVipDesc}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 lg:gap-4">
                                            <Check className="w-5 h-5 lg:w-6 lg:h-6 text-green-400 mt-0.5"/>
                                            <div>
                                                <p className="font-medium text-base lg:text-lg">{t.feeFreePeriod}</p>
                                                <p className="text-sm lg:text-base text-gray-400">{t.feeFreeDesc}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 lg:gap-4">
                                            <Check className="w-5 h-5 lg:w-6 lg:h-6 text-green-400 mt-0.5"/>
                                            <div>
                                                <p className="font-medium text-base lg:text-lg">{t.collectorsKit}</p>
                                                <p className="text-sm lg:text-base text-gray-400">{t.collectorsKitDesc}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 lg:gap-4">
                                            <Check className="w-5 h-5 lg:w-6 lg:h-6 text-green-400 mt-0.5"/>
                                            <div>
                                                <p className="font-medium text-base lg:text-lg">{t.earlyAccess}</p>
                                                <p className="text-sm lg:text-base text-gray-400">{t.earlyAccessDesc}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-sm lg:text-base text-gray-500 mt-8">
                                    {t.thankYou}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}