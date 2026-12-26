import React, { useState } from "react";
import { useRouter } from "next/router";
import { toast } from "react-toastify";

import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import { Form } from "../../../components/ui/Field";
import PinInput, { isPin } from "../../../components/ui/PinInput";
import api from "../../../utils/axios";
import { errorMessage } from "../../../utils/format";
import css from "../../../styles/Changepassword.module.css";

function ChangePin() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (value) => {
    setInvalid(false);
    setPin(value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isPin(pin)) {
      setInvalid(true);
      return toast.error("Please enter all 6 digits");
    }
    setLoading(true);
    api
      .get(`/user/pin/${pin}`)
      .then((res) => {
        toast.success(res.data.msg);
        router.replace("/profile/changenewpin");
      })
      .catch((err) => {
        setPin("");
        setInvalid(true);
        setLoading(false);
        toast.error(errorMessage(err));
      });
  };

  return (
    <AppLayout title="Change PIN">
      <Card title="Change PIN" description="Enter your current 6 digits FazzPay PIN below to continue to the next steps." fill>
        <Form className={css.form} onSubmit={handleSubmit}>
          <PinInput value={pin} onChange={handleChange} invalid={invalid} />
          <Button type="submit" loading={loading}>
            Continue
          </Button>
        </Form>
      </Card>
    </AppLayout>
  );
}

export default ChangePin;
