import React from "react";

//import css
import styles from "./Footer.module.css";

function Footer() {
   return (
      <footer className={styles.background}>
         <div className={styles.content_footer}>
            <p>2020 FazzPay. All rights reserved.</p>
            <div className={styles.data_company}>
               <a href="tel:+62563788829901">+62 5637 8882 9901</a>
               <a href="mailto:contact@fazzpay.com">contact@fazzpay.com</a>
            </div>
         </div>
      </footer>
   );
}

export default Footer;
