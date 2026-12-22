'use client';

import { useEffect } from 'react';

export default function GoogleTranslateLoader() {
  useEffect(() => {
    const userLang = navigator.language || (navigator as any).userLanguage;
    const lang = userLang.split('-')[0];

    if (lang !== 'fr') {
      document.cookie = `googtrans=/fr/${lang}; path=/`;
    }

    const addScript = document.createElement('script');
    addScript.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(addScript);

    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        { pageLanguage: 'fr', autoDisplay: false },
        'google_translate_element'
      );
    };
  }, []);

  return <div id="google_translate_element" style={{ display: 'none' }}></div>;
}