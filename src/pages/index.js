import Image from "next/image";
import Link from "next/link";

import { buttonClass } from "../components/ui/Button";
import styles from "../styles/Landpage.module.css";

import phoneHeader from "../assets/Landpage/png-phone.png";
import phone2 from "../assets/Landpage/png-phone2.png";
import partners from "../assets/Landpage/partners.png";
import profile1 from "../assets/Landpage/profil-1.png";
import profile2 from "../assets/Landpage/profil-2.png";
import profile3 from "../assets/Landpage/profil-3.png";

const ABOUT = [
  { icon: "fa-solid fa-phone", title: "24/7 Support", text: "We have 24/7 contact support so you can contact us whenever you want and we will respond to it." },
  { icon: "fa-solid fa-lock", title: "Data Privacy", text: "We make sure your data is safe in our database and we will encrypt any data you submitted to us." },
  { icon: "fa-solid fa-download", title: "Easy Download", text: "FazzPay is 100% totally free to use, it’s now available on Google Play Store and App Store." },
];

const FEATURES = [
  { title: "Small Fee", text: "We only charge 5% of every successful transaction done in FazzPay app." },
  { title: "Data Secured", text: "Your data is safe in our database, and every transfer is confirmed with your own 6 digits PIN." },
  { title: "User Friendly", text: "Transfer, top up and check your history from one simple dashboard, on any device." },
];

const REVIEWS = [
  { photo: profile1, name: "Sherina Chaw", text: "“I use this app since 2 years ago and this is the best app that I’ve ever used in my entire life”" },
  { photo: profile2, name: "Jessica Mera", text: "“I use FazzPay to manage all financial needs. It’s super easy to use and it’s 100% free app”" },
  { photo: profile3, name: "Robert Chandler", text: "“Since I’m using this app, I’m not going to move to another similar app. Thank you FazzPay!”" },
];

export default function Landing() {
  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Account">
          <span className={styles.brand}>FazzPay</span>
          <Link href="/login" className={styles.login}>
            Login
          </Link>
          <Link href="/register" className={styles.signup}>
            Sign Up
          </Link>
        </nav>
        <div className={styles.hero}>
          <div className={styles.heroText}>
            <h1>Awesome App For Saving Time.</h1>
            <p>We bring you a mobile app for banking problems that often waste much of your time.</p>
            <Link href="/register" className={buttonClass("primary")}>
              Try It Free
            </Link>
          </div>
          <div className={styles.heroImage}>
            <Image src={phoneHeader} alt="The FazzPay app on a phone" priority />
          </div>
        </div>
      </header>

      <main>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.inner}>
            <div className={styles.intro}>
              <h2>About the Application.</h2>
              <p>We have some great features from the application and it’s totally free to use by all users around the world.</p>
            </div>
            <div className={styles.cards}>
              {ABOUT.map(({ icon, title, text }) => (
                <div key={title} className={styles.card}>
                  <span className={styles.icon}>
                    <i className={icon} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.inner} ${styles.partners}`}>
            <div>
              <h2>100+ Trusted Partners.</h2>
              <p>We have reached global level and have 100+ brand partners around the globe.</p>
            </div>
            <Image src={partners} alt="Airbnb, Canon, Dell, Microsoft, Dropbox and H&M" />
          </div>
        </section>

        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={`${styles.inner} ${styles.features}`}>
            <Image src={phone2} alt="" className={styles.featuresImage} />
            <div>
              <h2>All The Great FazzPay Features.</h2>
              <ol className={styles.steps}>
                {FEATURES.map(({ title, text }, index) => (
                  <li key={title}>
                    <h3>
                      <span>{index + 1}.</span> {title}
                    </h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.intro}>
              <h2>What Users are Saying.</h2>
              <p>We have some great features from the application and it’s totally free to use by all users around the world.</p>
            </div>
            <div className={styles.cards}>
              {REVIEWS.map(({ photo, name, text }) => (
                <div key={name} className={styles.card}>
                  <Image src={photo} alt="" />
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.inner}>
          <p className={styles.brand}>FazzPay</p>
          <p className={styles.tagline}>Simplify financial needs and saving much time in banking needs with one single app.</p>
          <div className={styles.legal}>
            <span>2020 FazzPay. All rights reserved.</span>
            <div>
              <a href="tel:+62563788829901">+62 5637 8882 9901</a>
              <a href="mailto:contact@fazzpay.com">contact@fazzpay.com</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
