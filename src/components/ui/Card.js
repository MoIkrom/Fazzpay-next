import React from "react";
import styles from "./Card.module.css";

function Card({ title, titleAs: Title = "h1", description, action, fill = false, className = "", children }) {
  return (
    <section className={`${styles.card} ${fill ? styles.fill : ""} ${className}`}>
      {title ? (
        <div className={styles.head}>
          <div className={styles.row}>
            <Title className={styles.title}>{title}</Title>
            {action}
          </div>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export default Card;
