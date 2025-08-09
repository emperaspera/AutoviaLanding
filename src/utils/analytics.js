// Analytics utility functions

export const initializeAnalytics = (measurementId) => {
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

export const trackEvent = (eventName, parameters = {}) => {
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

export const trackPageView = (pageTitle, pageLocation) => {
    trackEvent('page_view', {
        page_title: pageTitle,
        page_location: pageLocation
    });
};