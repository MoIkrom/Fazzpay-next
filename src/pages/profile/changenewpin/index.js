import React, { useState } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import { Form } from "../../../components/ui/Field";
import PinInput, { isPin } from "../../../components/ui/PinInput";
import api from "../../../utils/axios";
import { errorMessage } from "../../../utils/format";
import css from "../../../styles/Changepassword.module.css";

function Changenewpin() {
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
      .patch(`/user/pin/${Cookies.get("id")}`, { pin })
      .then((res) => {
        toast.success(res.data.msg);
        router.replace("/profile");
      })
      .catch((err) => {
        toast.error(errorMessage(err));
        // The current PIN was entered too long ago: ask for it again
        if (err.response?.status === 403) return router.replace("/profile/changepin");
        setInvalid(true);
        setLoading(false);
      });
  };

  return (
    <AppLayout title="Change PIN">
      <Card title="Change PIN" description="Type your new 6 digits security PIN to use in FazzPay." fill>
        <Form className={css.form} onSubmit={handleSubmit}>
          <PinInput value={pin} onChange={handleChange} invalid={invalid} />
          <Button type="submit" loading={loading}>
            Change PIN
          </Button>
        </Form>
      </Card>
    </AppLayout>
  );
}

export default Changenewpin;
