import React, { useEffect, useId, useState } from "react";
import { toast } from "react-toastify";

import AppModal from "./AppModal";
import Button, { buttonClass } from "../ui/Button";
import api from "../../utils/axios";
import { errorMessage, groupDigits, toDigits } from "../../utils/format";
import styles from "./Modals.module.css";

function TopUpModal({ show, onHide }) {
  const inputId = useId();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");

  // Start clean every time it opens
  useEffect(() => {
    if (!show) return;
    setAmount("");
    setPaymentUrl("");
  }, [show]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!amount) return toast.error("Please enter the amount you want to top up");
    setLoading(true);
    api
      .post("/transaction/top-up", { amount })
      .then((res) => {
        const url = res.data.data.redirectUrl;
        // Browsers may block this new tab, so the modal also shows a link to the same page
        setPaymentUrl(url);
        window.open(url, "_blank", "noopener,noreferrer");
      })
      .catch((err) => toast.error(errorMessage(err)))
      .finally(() => setLoading(false));
  };

  return (
    <AppModal title="Top Up" show={show} onHide={onHide}>
      {paymentUrl ? (
        <>
          <p className={styles.text}>Your payment page is ready. If it didn’t open in a new tab, use the button below.</p>
          <div className={styles.actions}>
            <Button variant="soft" onClick={onHide}>
              Close
            </Button>
            <a className={buttonClass("primary")} href={paymentUrl} target="_blank" rel="noopener noreferrer">
              Open payment page
            </a>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <label htmlFor={inputId} className={styles.text}>
            Enter the amount of money, and click submit
          </label>
          <div className={styles.amount}>
            <span>IDR</span>
            <input id={inputId} type="text" inputMode="numeric" autoComplete="off" autoFocus placeholder="0" value={groupDigits(amount)} onChange={(event) => setAmount(toDigits(event.target.value))} />
          </div>
          <div className={styles.actions}>
            <Button type="submit" loading={loading}>
              {loading ? "Preparing your payment" : "Submit"}
            </Button>
          </div>
        </form>
      )}
    </AppModal>
  );
}

export default TopUpModal;
