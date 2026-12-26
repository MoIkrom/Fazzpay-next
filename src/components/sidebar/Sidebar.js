import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import styles from "./sidebar.module.css";

function Sidebar({ onNavigate, onTopUp, onLogout }) {
  const { pathname } = useRouter();

  const link = (label, href, icon, active) => (
    <Link href={href} className={`${styles.item} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined} onClick={onNavigate}>
      <i className={icon} aria-hidden="true" />
      {label}
    </Link>
  );

  return (
    <nav className={styles.nav} aria-label="Main menu">
      {link("Dashboard", "/home", "bi bi-grid-fill", pathname === "/home" || pathname === "/history")}
      {link("Transfer", "/transfer", "bi bi-wallet2", pathname.startsWith("/transfer"))}
      <button type="button" className={styles.item} onClick={onTopUp}>
        <i className="bi bi-plus-circle" aria-hidden="true" />
        Top Up
      </button>
      {link("Profile", "/profile", "bi bi-person-fill", pathname.startsWith("/profile"))}
      <button type="button" className={`${styles.item} ${styles.logout}`} onClick={onLogout}>
        <i className="bi bi-box-arrow-right" aria-hidden="true" />
        Logout
      </button>
    </nav>
  );
}

export default Sidebar;
