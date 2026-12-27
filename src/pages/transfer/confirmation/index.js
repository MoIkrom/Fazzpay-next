import React, { useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import PinInput, { isPin } from "../../../components/ui/PinInput";
import AppModal from "../../../components/modals/AppModal";
import TransferSummary from "../../../components/TransferSummary";
import NoTransfer from "../../../components/TransferSummary/NoTransfer";
import authActions from "../../../redux/actions/auth";
import api from "../../../utils/axios";
import { errorMessage } from "../../../utils/format";
import styles from "../../../styles/Confirmation.module.css";

function Confirmation() {
  const router = useRouter();
  const dispatch = useDispatch();
  const transfer = useSelector((state) => state.auth.transactions);
  const balance = useSelector((state) => state.auth.profile.balance);
  // How an earlier attempt to send this transfer went, if there was one
  const [earlier] = useState(transfer.result);

  const [showModal, setShowModal] = useState(false);
  const [pin, setPin] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [sending, setSending] = useState(false);

  const openModal = () => {
    setPin("");
    setInvalid(false);
    setShowModal(true);
  };

  const handleChange = (value) => {
    setInvalid(false);
    setPin(value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isPin(pin)) {
      setInvalid(true);
      return toast.error("Please enter all 6 digits");
    }
    // Stays on until this page is left, so the same transfer can't be sent twice
    setSending(true);
    try {
      await api.get(`/user/pin/${pin}`);
    } catch (err) {
      setSending(false);
      setPin("");
      setInvalid(true);
      return toast.error(errorMessage(err));
    }
    dispatch(
      authActions.transactionsSubmitThunk(
        { id: transfer.id, receiverId: transfer.receiverId, amount: transfer.amount, notes: transfer.notes },
        () => router.replace("/transfer/confirmation/success"),
        () => router.replace("/transfer/confirmation/failed")
      )
    );
  };

  if (!transfer.receiverId || earlier === "sent") return <NoTransfer />;

  return (
    <AppLayout title="Transfer Confirmation">
      <h1 className="visually-hidden">Transfer Confirmation</h1>
      <Card fill>
        {/* Without an answer, the amount may already be taken off the balance */}
        <TransferSummary balanceLeft={earlier === "unanswered" ? undefined : balance - transfer.amount} />
        <div className={styles.actions}>
          <Button onClick={openModal}>Continue</Button>
        </div>
      </Card>

      <AppModal title="Enter PIN to Transfer" show={showModal} onHide={() => !sending && setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <p className={styles.text}>Enter your 6 digits PIN for confirmation to continue transferring money.</p>
          <div className={styles.pin}>
            <PinInput value={pin} onChange={handleChange} invalid={invalid} />
          </div>
          <Button type="submit" className={styles.send} loading={sending}>
            Continue
          </Button>
        </form>
      </AppModal>
    </AppLayout>
  );
}

export default Confirmation;
