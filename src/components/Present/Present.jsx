import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

import CountUp from 'react-countup';
import styles from './Present.module.css';
import { HighlightedText } from '../common/HighlightedText';
import woman from '../../assets/images/woman.svg';
import decoration1 from '../../assets/shapes/decoration1.svg';
import arrow from '../../assets/icons/arrow-right.svg';
import play from '../../assets/icons/play.svg';
import star from '../../assets/icons/star.png';
import cube1 from '../../assets/icons/cube1.svg';
import cube2 from '../../assets/icons/cube2.svg';

const Present = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [shouldStartCount, setShouldStartCount] = useState(false);
  const counterCardRef = useRef(null);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  useEffect(() => {
    const counterCard = counterCardRef.current;
    if (!counterCard) return;

    if (!('IntersectionObserver' in window)) {
      setShouldStartCount(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldStartCount(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });

    observer.observe(counterCard);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="present" className={styles.hero}>
      <div className={styles.heroRight}>
        <img src={decoration1} alt="decoration1" className={styles.decoration1} />
        <div className={styles.textHero}>
          <h1>
            <HighlightedText
              text={t('present.title')}
              shape="present"
            />
          </h1>

          <p className={styles.heroDescription}>
            {t('present.description')}
          </p>
          <div className={styles.containerGuide}>
            <div className={styles.textGuide}>
              <h2 className={styles.titleGuide}>{t('present.guideTitle')}</h2>
              <p>{t('present.guideDescription')}</p>
            </div>
            <div className={styles.buttonGuide}>
              <span className={styles.buttonTextGuide}>{t('present.readArticle')}</span>
              <img src={arrow} alt="arrow" />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.heroLeft}>
        <div className={styles.containerFoto}>
          <img src={woman} alt="woman" className={styles.svgWoman} />
          <button className={styles.heroButton} onClick={openModal}>
            <span>{t('present.watchTutorial')}</span>
            <img src={play} alt="play" />
          </button>

          {isOpen && (
            <div className={styles.modalOverlay} onClick={closeModal}>
              <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                <iframe
                  src={i18n.language === 'es'
                    ? 'https://www.youtube.com/embed/v6tk0CxaVU8?si=vnHiJ-TvIAwKS1Ps&autoplay=1'
                    : 'https://www.youtube.com/embed/rxKFcTRQ_bM?autoplay=1'}
                  title="YouTube Video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>
                <button className={styles.closeButton} onClick={closeModal}>×</button>
              </div>
            </div>
          )}

          <div className={styles.containerCubes}>
            <div className={`${styles.chatbot} slide-in-left`}>
              <img src={cube2} alt="cube2" />
              <span>{t('present.chatbot')}</span>
            </div>
            <div className={`${styles.chatgpt} slide-in-left anim-delay-1`}>
              <img src={cube1} alt="cube1" />
              <span>{t('present.chatgpt')}</span>
            </div>
          </div>
        </div>

        <div className={styles.cards}>
          <div ref={counterCardRef} className={`${styles.card1} rise-in`}>
            <div className={styles.cardContent1}>
              <h1>
                +{' '}
                {shouldStartCount ? (
                  <CountUp start={0} end={500} duration={2.5}>
                    {({ countUpRef }) => <span ref={countUpRef} />}
                  </CountUp>
                ) : (
                  <span>0</span>
                )}
              </h1>
              <p className={styles.cardSubtitle1}>{t('present.cardSubtitle')}</p>
            </div>
          </div>

          <div className={`${styles.card2} rise-in anim-delay-1`}>
            <div className={styles.conteinerStars}>
              <img src={star} alt="star" />
              <img src={star} alt="star" />
              <img src={star} alt="star" />
            </div>
            <div className={styles.cardContent2}>
              <span className={styles.cardtitle2}>{t('present.cardTitle')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Present };
