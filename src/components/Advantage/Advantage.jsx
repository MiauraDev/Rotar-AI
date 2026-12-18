import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './Advantage.module.css';
import { HighlightedText } from '../common/HighlightedText';
import arrow from '../../assets/icons/arrow-up-right-white.svg';
import decoration3 from '../../assets/shapes/decoration3.svg';

import chat1 from '../../assets/images/chatmode1.svg';
import chat2 from '../../assets/images/chatmode2.svg';
import chat3 from '../../assets/images/chatmode3.svg';
import chat4 from '../../assets/images/chatmode4.svg';
import chat5 from '../../assets/images/chatmode5.svg';
import chat6 from '../../assets/images/chatmode6.svg';

const Advantage = () => {
  const { t, i18n } = useTranslation();
  const [activeAccordion, setActiveAccordion] = useState('engage');

  const handleAccordionClick = (section) => {
    setActiveAccordion(section);
  };

  const getImageBySection = () => {
    const isSpanish = i18n.language === 'es';
    if (activeAccordion === 'nurture') return isSpanish ? chat5 : chat2;
    if (activeAccordion === 'qualify') return isSpanish ? chat6 : chat3;
    return isSpanish ? chat4 : chat1; // engage
  };

  return (
    <div id="solutions" className={styles.advantage}>
      <div className={styles.advantageTop}>
        <div className={styles.textSection}>
          <p>{t('advantage.description')}</p>
          <button className={styles.getStartedButton}>
            {t('advantage.button')}
            <img src={arrow} alt="Arrow Icon" className={styles.arrowIcon} />
          </button>
        </div>

        <div className={styles.title}>
          <img src={decoration3} alt="decoration3" className={styles.decoration3} />
          <h1>
            <HighlightedText
              text={t('advantage.title')}
              shape="advantage"
            />
          </h1>
        </div>
      </div>

      <div className={styles.background}>
        <div className={styles.contentWrapper}>
          <div className={styles.containerAccordion}>
            <div
              className={`${styles.accordion} ${activeAccordion === 'engage' ? styles.active : ''}`}
              onClick={() => handleAccordionClick('engage')}
            >
              <h3>{t('advantage.accordion.engage.title')}</h3>
              <p>{t('advantage.accordion.engage.description')}</p>
            </div>

            <div
              className={`${styles.accordion} ${activeAccordion === 'nurture' ? styles.active : ''}`}
              onClick={() => handleAccordionClick('nurture')}
            >
              <h3>{t('advantage.accordion.nurture.title')}</h3>
              <p>{t('advantage.accordion.nurture.description')}</p>
            </div>

            <div
              className={`${styles.accordion} ${activeAccordion === 'qualify' ? styles.active : ''}`}
              onClick={() => handleAccordionClick('qualify')}
            >
              <h3>{t('advantage.accordion.qualify.title')}</h3>
              <p>{t('advantage.accordion.qualify.description')}</p>
            </div>
          </div>

          <div className={styles.illustrations}>
            <div className={`${styles.illustrationMotion} reveal`}>
              <img
                key={`${activeAccordion}-${i18n.language}`}
                src={getImageBySection()}
                alt="Chatbot Illustration"
                className={styles.illustrationImage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Advantage };
