import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './StartProject.module.css';
import { HighlightedText } from '../common/HighlightedText';
import arrowWhite from '../../assets/icons/arrow-up-right-white.svg';

const StartProject = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = t('startProject.categories', { returnObjects: true }) || [];
  const templates = t('startProject.templates', { returnObjects: true }) || [];

  const filteredTemplates =
    selectedCategory === 'All'
      ? templates
      : templates.filter((item) => item.category === selectedCategory);

  return (
    <section className={styles.startProject} id="templates">
      <div className={styles.leftColumn}>
        <h1 className={styles.title}>
          <HighlightedText text={t('startProject.title')} />
        </h1>

        <div className={styles.categories}>
          <button
            type="button"
            className={`${styles.chip} ${selectedCategory === 'All' ? styles.chipActive : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            {t('startProject.allCategory')}
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.chip} ${selectedCategory === category ? styles.chipActive : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.rightColumn}>
        <div className={styles.cardsTrack}>
          {filteredTemplates.map((template) => (
            <article key={template.id} className={`${styles.templateCard} reveal`}>
              <div className={styles.previewBox}>
                <div className={styles.chatBubbleUser}>{template.prompt}</div>
                <div className={styles.chatBubbleBot}>{template.reply}</div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{template.title}</h3>
                <p className={styles.cardDescription}>{template.description}</p>
              </div>

              <button type="button" className={styles.templateButton}>
                <span>{t('startProject.button')}</span>
                <img src={arrowWhite} alt="" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export { StartProject };
