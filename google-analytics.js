/**
 * Gradwear Closet
 * Google Analytics 4 Tracking
 * Measurement ID: G-W2TOW2PG5N
 */

(function () {
  'use strict';

  // Prevent duplicate installation on the same page
  if (window.gradwearAnalyticsLoaded) return;
  window.gradwearAnalyticsLoaded = true;

  const GA_ID = 'G-W2TOW2PG5N';

  // Initialise Google Analytics data layer
  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  // Configure Google Analytics
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  // Load Google Analytics tracking library
  const script = document.createElement('script');
  script.async = true;
  script.src =
    'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;

  document.head.appendChild(script);

})();
