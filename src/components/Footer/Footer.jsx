import { useTranslation } from 'react-i18next';
import styles from './Footer.module.css';

const Footer = () => {
  const { t } = useTranslation();

  const companyLinks = t('footer.columns.company.links', { returnObjects: true }) || [];
  const resourcesLinks = t('footer.columns.resources.links', { returnObjects: true }) || [];
  const legalLinks = t('footer.columns.legal.links', { returnObjects: true }) || [];
  const socials = t('footer.socials', { returnObjects: true }) || [];

  return (
    <footer className={styles.footer}>
      <div className={styles.topRow}>
        <div className={styles.columnsGrid}>
          <div className={styles.column}>
            <h4>{t('footer.columns.company.title')}</h4>
            <ul>
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#top">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h4>{t('footer.columns.resources.title')}</h4>
            <ul>
              {resourcesLinks.map((link) => (
                <li key={link}>
                  <a href="#templates">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h4>{t('footer.columns.legal.title')}</h4>
            <ul>
              {legalLinks.map((link) => (
                <li key={link}>
                  <a href="#top">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.brandColumn}>
          <div className={styles.brand}>
            <img src="/logo-white.svg" alt="Rotar AI" />
            <span>Rotar AI</span>
          </div>
          <p className={styles.brandDescription}>{t('footer.description')}</p>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.socials}>
          {socials.map((social) => (
            <a key={social} href="#top" className={styles.socialPill}>
              {social}
            </a>
          ))}
        </div>

        <p className={styles.copyright}>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
};

export { Footer };
