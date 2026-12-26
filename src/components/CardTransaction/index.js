import React from "react";

import Avatar from "../ui/Avatar";
import { rupiah } from "../../utils/format";
import styles from "./CardTransaction.module.css";

const LABELS = { topup: "Top up", accept: "Received", send: "Sent" };

function CardTransaction({ image, name, type, amount }) {
  const incoming = type === "topup" || type === "accept";

  return (
    <li className={styles.card}>
      <Avatar image={image} />
      <div className={styles.detail}>
        <p className={styles.name}>{name}</p>
        <p className={styles.type}>{LABELS[type] || type}</p>
      </div>
      <p className={incoming ? styles.incoming : styles.outgoing}>
        {incoming ? "+" : "-"} {rupiah(amount)}
      </p>
    </li>
  );
}

export default CardTransaction;
