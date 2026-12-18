import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './Testimoni.module.css';
import user1 from '../../assets/images/user1-portrait.jpg';
import arrowWhite from '../../assets/icons/arrow-up-right-white.svg';
import rotarIcon from '../../assets/icons/rotar.png';

const Testimoni = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = t('testimoni.items', { returnObjects: true }) || [];
  const current = items[activeIndex] || items[0] || {};
  const titleLines = t('testimoni.title').split('\n');

  const handleNext = () => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className={styles.testimoni} id="testimonials">
      <div className={styles.headerRow}>
        <h1 className={styles.title}>
          {titleLines.map((line, index) => (
            <span key={index}>
              {line}
              {index < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className={styles.subtitle}>{t('testimoni.subtitle')}</p>
      </div>

      <div className={styles.contentRow}>
        <div className={`${styles.portraitCard} reveal`}>
          <img
            src={user1}
            alt={current.name || 'Customer'}
            className={styles.portraitImage}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.portraitOverlay}>
            <span className={styles.personName}>{current.name}</span>
            <span className={styles.personRole}>{current.role}</span>
          </div>
        </div>

        <div className={`${styles.quoteColumn} reveal`}>
          <div className={styles.quoteCard}>
            <div className={styles.badge}>
              <span className={styles.badgeIcon}>
                <img src={rotarIcon} alt="" aria-hidden="true" />
              </span>
              <span>{current.badge}</span>
            </div>
            <p className={styles.quoteText}>&ldquo;{current.quote}&rdquo;</p>
          </div>

          <div className={styles.controlsRow}>
            <span className={styles.counterPill}>
              {activeIndex + 1} / {items.length}
            </span>
            <button type="button" className={styles.nextButton} onClick={handleNext}>
              <span>{t('testimoni.nextButton')}</span>
              <img src={arrowWhite} alt="" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Testimoni };
