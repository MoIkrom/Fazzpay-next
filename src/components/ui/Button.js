import React from "react";
import styles from "./Button.module.css";

// Also used on its own to make a <Link> look like a button
export const buttonClass = (variant = "primary", className = "") => `${styles.button} ${styles[variant]} ${className}`;

function Button({ variant = "primary", type = "button", icon, loading = false, disabled = false, className, children, ...props }) {
  return (
    <button type={type} className={buttonClass(variant, className)} disabled={disabled || loading} aria-busy={loading} {...props}>
      {loading ? <span className="spinner-border spinner-border-sm" aria-hidden="true" /> : null}
      {!loading && icon ? <i className={icon} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export default Button;
