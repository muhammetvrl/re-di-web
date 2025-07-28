import React from 'react';
import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.css'; // Assuming you'll create a CSS file for styling

interface Language {
  code: string;
  name: string;
  display: string;
}

interface LanguageSwitcherProps {
  variant?: 'default' | 'black';
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ variant = 'default' }) => {
  const { i18n } = useTranslation();

  const languages: Language[] = [
    { code: 'tr', name: 'Türkçe', display: 'TR' },
    { code: 'en', name: 'English', display: 'EN' },
  ];

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code);
  };

  return (
    <div className={`language-switcher-container ${variant === 'black' ? 'black-variant' : ''}`}>
      {languages.map((lang) => (
        <button
          key={lang.code}
          className={`language-button ${i18n.language === lang.code ? 'active' : ''}`}
          onClick={() => handleLanguageChange(lang.code)}
        >
          {lang.display}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
