import React, { useEffect, useRef } from 'react'
import Drawers from "react-modern-drawer"
import styles from "./Drawer.module.css"

function Drawer({ open, onClose, children }) {
    const closeButton = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        // Hidden elements can't take focus, so wait until the panel has started to slide in
        const timer = setTimeout(() => closeButton.current?.focus(), 100);
        return () => clearTimeout(timer);
    }, [open]);

    useEffect(() => {
        if (!open) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [open, onClose]);

    return (
        <Drawers open={open} onClose={onClose} direction="left" className="" size="min(290px, 84vw)" overlayColor="#0c1a31" overlayOpacity={0.5} zIndex={1000}>
            <div className={styles.panel}>
                <div className={styles.head}>
                    <p className={styles.brand}>FazzPay</p>
                    <button type="button" ref={closeButton} className={styles.close} onClick={onClose} aria-label="Close menu">
                        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
                <div className={styles.body}>{children}</div>
            </div>
        </Drawers>
    )
}

export default Drawer
