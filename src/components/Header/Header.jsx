import { useState } from 'react';
import styles from './Header.module.css';
import arrow from '../../assets/icons/arrow-up-right.svg';
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'es').split('-')[0];

  const toggleLanguage = () => {
    const nextLanguage = currentLang === 'es' ? 'en' : 'es';
    i18n.changeLanguage(nextLanguage);
    window.localStorage.setItem('language', nextLanguage);
  };

  return (
    <header id="top" className={styles.header}>
      <nav className={styles.navbar} aria-label={currentLang === 'es' ? 'Navegación principal' : 'Primary navigation'}>
        <a className={styles.logo} href="#" onClick={() => setIsMenuOpen(false)}>
          <img src="/rotar.svg" alt="" />
          <span className={styles.logoText}>Rotar AI</span>
        </a>

        <div
          id="primary-navigation"
          className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ''}`}
        >
          <a href="#" onClick={() => setIsMenuOpen(false)}>{t('navbar.home')}</a>
          <a href="#solutions" onClick={() => setIsMenuOpen(false)}>{t('navbar.solutions')}</a>
          <a href="#templates" onClick={() => setIsMenuOpen(false)}>{t('navbar.templates')}</a>
          <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>{t('navbar.testimonials')}</a>
        </div>

        <div className={styles.groupButton}>
          <button
            type="button"
            className={styles.languageSwitcher}
            onClick={toggleLanguage}
            aria-label={currentLang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
            title={currentLang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
          >
            <i className="uil uil-english-to-chinese" aria-hidden="true" />
          </button>

          <a className={styles.demoButton} href="#take-control" onClick={() => setIsMenuOpen(false)}>
            {t('navbar.demo')}
            <img src={arrow} alt="" aria-hidden="true" />
          </a>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-label={isMenuOpen
              ? (currentLang === 'es' ? 'Cerrar menú' : 'Close menu')
              : (currentLang === 'es' ? 'Abrir menú' : 'Open menu')}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            <i className={`uil ${isMenuOpen ? 'uil-times' : 'uil-bars'}`} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export { Header };
