import React from "react";
import Button from "./Button";
import styles from "./StatusMessage.module.css";

const ICONS = { empty: "bi bi-inbox", error: "bi bi-cloud-slash" };

// What a list or card shows when it has no data to render: type is "loading", "empty" or "error"
function StatusMessage({ type, onRetry, children }) {
  if (type === "loading")
    return (
      <div className={styles.status} role="status">
        <span className="spinner-border text-primary" aria-hidden="true" />
        <span className="visually-hidden">Loading</span>
      </div>
    );

  return (
    <div className={styles.status} role={type === "error" ? "alert" : undefined}>
      <i className={ICONS[type]} aria-hidden="true" />
      <div className={styles.text}>{children}</div>
      {onRetry ? (
        <Button variant="soft" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}

export default StatusMessage;
