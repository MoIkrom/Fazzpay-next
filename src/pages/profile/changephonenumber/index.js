import React, { useState } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import Field, { Form } from "../../../components/ui/Field";
import api from "../../../utils/axios";
import { errorMessage } from "../../../utils/format";
import css from "../../../styles/Changepassword.module.css";

// Numbers are stored starting with 0: "812...", "62812...", "620812..." and "0062812..." all become "0812..."
const toLocalNumber = (digits) => `0${digits.replace(/^(?:(?:00)?62)?0*/, "")}`;

function ChangePhoneNumber() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setInvalid(false);
    setPhoneNumber(event.target.value.replace(/\D/g, "").slice(0, 16));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!phoneNumber) {
      setInvalid(true);
      return toast.error("Phone number can't be empty");
    }
    setLoading(true);
    api
      .patch(`/user/profile/${Cookies.get("id")}`, { noTelp: toLocalNumber(phoneNumber) })
      .then(() => {
        toast.success("Success Change Phone Number");
        router.replace("/profile");
      })
      .catch((err) => {
        setInvalid(true);
        setLoading(false);
        toast.error(errorMessage(err));
      });
  };

  return (
    <AppLayout title="Edit Phone Number">
      <Card title="Edit Phone Number" description="Add at least one phone number for the transfer ID so you can start transferring your money to another user." fill>
        <Form className={css.form} onSubmit={handleSubmit}>
          <Field label="Phone number" icon="fa-solid fa-phone" type="tel" name="phone" autoComplete="tel" placeholder="Enter your phone number" value={phoneNumber} onChange={handleChange} invalid={invalid} />
          <Button type="submit" loading={loading}>
            Edit Phone Number
          </Button>
        </Form>
      </Card>
    </AppLayout>
  );
}

export default ChangePhoneNumber;
