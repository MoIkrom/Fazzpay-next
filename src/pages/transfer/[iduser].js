import React, { useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import AppLayout from "../../components/layout/AppLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Field, { Form } from "../../components/ui/Field";
import StatusMessage from "../../components/ui/StatusMessage";
import ProfileTransfer from "../../components/card_profile_transfer/ProfileTransfer";
import authActions from "../../redux/actions/auth";
import newId from "../../utils/newId";
import useApi from "../../utils/useApi";
import { rupiah, toDigits } from "../../utils/format";
import css from "../../styles/TransferDetail.module.css";

function TransferID() {
  const router = useRouter();
  const dispatch = useDispatch();
  const balance = useSelector((state) => state.auth.profile.balance);

  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");

  // The id is missing on the first render after a refresh, so wait for it
  const { iduser } = router.query;
  const receiver = useApi(iduser ? `/user/profile/${iduser}` : null);

  const overBalance = Number(amount) > Number(balance);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!amount) return toast.error("Please enter the amount you want to transfer");
    if (overBalance) return toast.error("The amount is more than your balance");
    // The backend sends the money only once per id, however often this transfer is submitted
    dispatch(authActions.transactionsThunk({ id: newId(), receiverId: iduser, amount, notes }, () => router.push("/transfer/confirmation")));
  };

  return (
    <AppLayout title="Transfer Money">
      <Card title="Transfer Money" fill>
        {receiver.loading ? <StatusMessage type="loading" /> : null}
        {receiver.error ? (
          <StatusMessage type="error" onRetry={receiver.retry}>
            {receiver.error}
          </StatusMessage>
        ) : null}
        {!receiver.loading && receiver.data ? (
          <>
            <ProfileTransfer user={receiver.data.data} />
            <p className={css.hint}>Type the amount you want to transfer and then press continue to the next steps.</p>
            <Form className={css.form} onSubmit={handleSubmit}>
              <div className={css.amount}>
                <input type="text" inputMode="numeric" autoComplete="off" aria-label="Amount" aria-describedby="available" aria-invalid={overBalance} placeholder="IDR 0" value={amount && rupiah(amount)} onChange={(event) => setAmount(toDigits(event.target.value))} />
                <p id="available" className={overBalance ? css.over : undefined}>
                  {rupiah(balance)} Available
                </p>
              </div>
              <Field label="Notes" icon="fa-solid fa-pencil" name="notes" autoComplete="off" maxLength={200} placeholder="Add some notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
              <Button type="submit">Continue</Button>
            </Form>
          </>
        ) : null}
      </Card>
    </AppLayout>
  );
}

export default TransferID;
