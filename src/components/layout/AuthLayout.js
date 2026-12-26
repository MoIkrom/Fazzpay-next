import React from "react";
import Head from "next/head";
import Link from "next/link";

import Dashboard from "../dashboard/Dashboard";
import styles from "./AuthLayout.module.css";

// Frame of the login, register, reset password and PIN pages.
// Wide screens show title/text next to the artwork; small screens show the shorter pair.
function AuthLayout({ pageTitle, icon, title, text, shortTitle = title, shortText = text, children }) {
  return (
    <div className={styles.page}>
      <Head>
        <title>{`${pageTitle} | FazzPay`}</title>
      </Head>
      <Dashboard />
      <main className={styles.main}>
        <Link href="/" className={styles.brand}>
          FazzPay
        </Link>
        <div className={styles.panel}>
          {icon}
          <h1 className={styles.title}>
            <span className={styles.wide}>{title}</span>
            <span className={styles.small}>{shortTitle}</span>
          </h1>
          <p className={styles.text}>
            <span className={styles.wide}>{text}</span>
            <span className={styles.small}>{shortText}</span>
          </p>
          {children}
        </div>
      </main>
    </div>
  );
}

export function AuthNote({ children }) {
  return <p className={styles.note}>{children}</p>;
}

export default AuthLayout;
