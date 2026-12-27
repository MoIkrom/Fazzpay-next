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

function Changepassword() {
  const router = useRouter();
  const [body, setBody] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
  const [invalid, setInvalid] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setInvalid([]);
    setBody({ ...body, [event.target.name]: event.target.value });
  };

  const fail = (message, fields) => {
    setInvalid(fields);
    toast.error(message);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const empty = Object.keys(body).filter((name) => !body[name]);
    if (empty.length > 0) return fail("Data cannot be empty", empty);
    if (body.newPassword.length < 8) return fail("Your new password needs at least 8 characters", ["newPassword", "confirmPassword"]);
    if (body.newPassword !== body.confirmPassword) return fail("The new passwords are not the same", ["newPassword", "confirmPassword"]);
    setLoading(true);
    api
      .patch(`/user/password/${Cookies.get("id")}`, body)
      .then((res) => {
        toast.success(res.data.msg);
        router.replace("/profile");
      })
      .catch((err) => {
        setLoading(false);
        const message = errorMessage(err);
        fail(message, /current password/.test(message) ? ["oldPassword"] : []);
      });
  };

  const field = (name, label, placeholder, autoComplete) => (
    <Field label={label} icon="fa-solid fa-lock" type="password" name={name} placeholder={placeholder} autoComplete={autoComplete} value={body[name]} onChange={handleChange} invalid={invalid.includes(name)} />
  );

  return (
    <AppLayout title="Change Password">
      <Card title="Change Password" description="You must enter your current password and then type your new password twice." fill>
        <Form className={css.form} onSubmit={handleSubmit}>
          {field("oldPassword", "Current password", "Enter your current password", "current-password")}
          {field("newPassword", "New password", "Enter your new password", "new-password")}
          {field("confirmPassword", "Repeat new password", "Repeat your new password", "new-password")}
          <Button type="submit" loading={loading}>
            Change Password
          </Button>
        </Form>
      </Card>
    </AppLayout>
  );
}

export default Changepassword;
