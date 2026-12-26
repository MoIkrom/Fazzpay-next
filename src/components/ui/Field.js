import React, { useId, useState } from "react";
import styles from "./Field.module.css";

export function Form({ className = "", children, ...props }) {
  return (
    <form className={`${styles.form} ${className}`} noValidate {...props}>
      {children}
    </form>
  );
}

function Field({ label, icon, type = "text", invalid = false, ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={`${styles.control} ${invalid ? styles.invalid : ""}`}>
        {icon ? <i className={icon} aria-hidden="true" /> : null}
        <input id={id} type={isPassword && visible ? "text" : type} aria-invalid={invalid} {...props} />
        {isPassword ? (
          <button type="button" className={styles.toggle} onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>
            <i className={visible ? "fa-regular fa-eye" : "fa-regular fa-eye-slash"} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default Field;
