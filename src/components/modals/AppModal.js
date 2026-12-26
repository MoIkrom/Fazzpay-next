import React from "react";
import Modal from "react-bootstrap/Modal";
import styles from "./Modals.module.css";

function AppModal({ title, show, onHide, children }) {
  return (
    <Modal show={show} onHide={onHide} centered backdrop="static" contentClassName={styles.content} aria-label={title}>
      <div className={styles.head}>
        <h2 className={styles.title}>{title}</h2>
        <button type="button" className={styles.close} onClick={onHide} aria-label="Close">
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>
      {children}
    </Modal>
  );
}

export default AppModal;
