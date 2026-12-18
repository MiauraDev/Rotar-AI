import spotify from '../../assets/icons/spotify.svg';
import microsoft from '../../assets/icons/microsoft.svg';
import mcafee from '../../assets/icons/mcafee.svg';
import google from '../../assets/icons/google.svg';
import fedex from '../../assets/icons/fedex.svg';
import styles from './Companies.module.css';

const companies = [
  { name: 'Spotify', logo: spotify },
  { name: 'Microsoft', logo: microsoft },
  { name: 'McAfee', logo: mcafee },
  { name: 'Google', logo: google },
  { name: 'FedEx', logo: fedex },
];

const Companies = () => {
  return (
    <section className={styles.companies} aria-label="Companies using Rotar AI">
      <div className={styles.track}>
        {[false, true].map((isDuplicate) => (
          <div
            className={styles.logoGroup}
            key={isDuplicate ? 'duplicate' : 'original'}
            aria-hidden={isDuplicate}
          >
            {companies.map(({ name, logo }) => (
              <img
                key={name}
                src={logo}
                alt={isDuplicate ? '' : name}
                draggable="false"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export { Companies };