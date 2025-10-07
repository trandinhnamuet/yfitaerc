'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const languages = [
    { code: 'vi', name: 'Tiếng Việt', flag: '/flag/flag-vietnam.webp' },
    { code: 'en', name: 'English', flag: '/flag/flag-united-state.png' }
];

export default function LanguageSelector() {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState(i18n.language);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const currentLanguage = languages.find(lang => lang.code === currentLang) || languages[0];

    const handleLanguageChange = (languageCode: string) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('selectedLanguage', languageCode);
        }
        i18n.changeLanguage(languageCode);
        setCurrentLang(languageCode);
        setIsOpen(false);
    };

    useEffect(() => {
        setCurrentLang(i18n.language);
    }, [i18n.language]);

    const handleMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsOpen(false);
        }, 150);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
                    <button
                        className="w-10 h-10 p-0 flex items-center justify-center border border-gray-300 bg-gradient-to-br from-[#1BB6A6] to-[#0F665D] rounded-md shadow hover:brightness-110 transition"
                        aria-label="Select language"
                    >
                        <img
                            src={currentLanguage.flag}
                            alt={currentLanguage.name}
                            className="w-6 h-6 object-cover rounded-md"
                        />
                    </button>
            {isOpen && (
                <div className="absolute right-0 top-full mt-1 min-w-[160px] bg-gradient-to-br from-[#158E82] to-[#46E3D4] border border-gray-200 rounded-md shadow-lg z-50">
                    {languages.map((language) => (
                        <button
                            key={language.code}
                            onClick={() => handleLanguageChange(language.code)}
                            className="flex items-center w-full px-3 py-2 first:rounded-t-md last:rounded-b-md text-left transition-colors duration-200 hover:bg-gradient-to-br hover:from-[#3ee6d1] hover:to-[#7ff6e7]"
                        >
                            <img
                                src={language.flag}
                                alt={language.name}
                                className="w-5 h-5 object-cover rounded mr-2"
                            />
                            <span className="text-sm">{language.name}</span>
                            {language.code === currentLang && (
                                <span className="ml-auto text-xs text-blue-600">✓</span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
