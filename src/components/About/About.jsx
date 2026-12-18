import { useTranslation } from 'react-i18next';
import aboutStyles from './About.module.css';

import { HighlightedText } from '../common/HighlightedText';
import decoration2 from '../../assets/shapes/decoration2.svg';

import OurIntegrations from './ourIntegrations';
import GridAbout from './gridAbout';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="solutions" className={aboutStyles.about}>
      <div className={aboutStyles.aboutcontainerright}>
        <div className={aboutStyles.aboutleft}>
          <div className={aboutStyles.titleWrapper}>
            <img src={decoration2} alt="decoration2" className={aboutStyles.decoration2} />
            <h1 className={aboutStyles.textpresent}>
              <HighlightedText
                text={t('about.title')}
                shape="about"
              />
            </h1>
            <p className={aboutStyles.aboutDescription}>
              {t('about.description')}
            </p>
          </div>
        </div>
        <OurIntegrations />
      </div>

      <div className={aboutStyles.containerGridAbout}>
        <GridAbout />
      </div>
    </section>
  );
};

export { About };
