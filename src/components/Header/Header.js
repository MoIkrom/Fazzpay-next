import React from "react";
import Link from "next/link";
import { useSelector } from "react-redux";

import Avatar from "../ui/Avatar";
import { fullName } from "../../utils/format";
import styles from "./Header.module.css";

function Header({ onMenu }) {
  const profile = useSelector((state) => state.auth.profile);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button type="button" className={styles.menu} onClick={onMenu} aria-label="Open menu">
          <i className="fa-solid fa-bars" aria-hidden="true" />
        </button>
        <Link href="/home" className={styles.brand}>
          FazzPay
        </Link>
        <Link href="/profile" className={styles.profile}>
          <Avatar image={profile.image} size={48} />
          <span className={styles.identity}>
            <span className={styles.hello}>Hello,</span>
            <span className={styles.name}>{fullName(profile.firstname, profile.lastname) || "My account"}</span>
            <span className={styles.phone}>{profile.number || "No phone number yet"}</span>
          </span>
        </Link>
        <Link href="/history" className={styles.bell} aria-label="Transaction history" title="Transaction history">
          <i className="fa-regular fa-bell" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

export default Header;
