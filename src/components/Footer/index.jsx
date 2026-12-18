import instagram from '../../assets/icons/instagram.svg';
import whatsapp from '../../assets/icons/whatsapp.svg';
import styles from './Footer.module.css';

const MAP_SRC =
  'https://www.google.com/maps?q=Dubininskaya+Ulitsa,+96,+Moscow,+Russia,+115093&z=15&output=embed';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <h2 className={styles.title}>Contact</h2>

        <ul className={styles.grid}>
          <li className={styles.card}>
            <span className={styles.label}>Phone</span>
            <a href="tel:+74993506604" className={styles.value}>
              +7 (499) 350-66-04
            </a>
          </li>
          <li className={styles.card}>
            <span className={styles.label}>Socials</span>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <img src={instagram} alt="" width="44" height="44" />
              </a>
              <a href="https://wa.me/74993506604" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <img src={whatsapp} alt="" width="44" height="44" />
              </a>
            </div>
          </li>
          <li className={styles.card}>
            <span className={styles.label}>Address</span>
            <address className={styles.value}>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</address>
          </li>
          <li className={styles.card}>
            <span className={styles.label}>Working Hours</span>
            <span className={styles.value}>24 hours a day</span>
          </li>
        </ul>

        <iframe
          className={styles.map}
          src={MAP_SRC}
          title="Shop location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </footer>
  );
}

export default Footer;
