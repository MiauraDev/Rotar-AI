import { useTranslation } from 'react-i18next';
import styles from './TakeControl.module.css';
import arrowWhite from '../../assets/icons/arrow-up-right-white.svg';
import arrowDark from '../../assets/icons/arrow-up-right.svg';

const TakeControl = () => {
  const { t } = useTranslation();
  const titleLines = t('takeControl.title').split('\n');

  return (
    <section id="take-control" className={`${styles.takeControl} reveal`}>
      <h1 className={styles.title}>
        {titleLines.map((line, index) => (
          <span key={index}>
            {line}
            {index < titleLines.length - 1 && <br />}
          </span>
        ))}
      </h1>

      <div className={styles.bottomRow}>
        <p className={styles.description}>{t('takeControl.description')}</p>

        <div className={styles.actions}>
          <button type="button" className={styles.primaryBtn}>
            <span>{t('takeControl.bookDemo')}</span>
            <img src={arrowWhite} alt="" aria-hidden="true" />
          </button>
          <button type="button" className={styles.secondaryBtn}>
            <span>{t('takeControl.contactUs')}</span>
            <img src={arrowDark} alt="" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export { TakeControl };
