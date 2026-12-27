import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { toast } from "react-toastify";

import AuthLayout, { AuthNote } from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Field, { Form } from "../../components/ui/Field";
import { register } from "../../utils/axios";
import { errorMessage } from "../../utils/format";
import css from "../../styles/Register.module.css";

function Register() {
  const router = useRouter();

  const [body, setBody] = useState({ firstName: "", lastName: "", email: "", password: "" });
  // Names of the fields that need another look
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
    if (body.password.length < 8) return fail("Your password needs at least 8 characters", ["password"]);
    setLoading(true);
    register(body)
      .then((res) => {
        toast.success(`Register success ${body.firstName}`);
        toast.success(res.data.msg, { autoClose: 6000 });
        router.push("/login");
      })
      .catch((err) => {
        setLoading(false);
        const message = errorMessage(err);
        fail(message, /e-mail/.test(message) ? ["email"] : []);
      });
  };

  return (
    <AuthLayout
      pageTitle="Sign Up"
      title="Start Accessing Banking Needs With All Devices and All Platforms With 30.000+ Users"
      text="Transferring money is easier than ever, you can access FazzPay wherever you are. Desktop, laptop, mobile phone? We cover all of that for you!"
      shortTitle="Sign Up"
      shortText="Create your account to access FazzPay."
    >
      <Form onSubmit={handleSubmit}>
        <div className={css.names}>
          <Field label="First name" icon="fa-regular fa-user" name="firstName" autoComplete="given-name" placeholder="Your firstname" value={body.firstName} onChange={handleChange} invalid={invalid.includes("firstName")} />
          <Field label="Last name" icon="fa-regular fa-user" name="lastName" autoComplete="family-name" placeholder="Your lastname" value={body.lastName} onChange={handleChange} invalid={invalid.includes("lastName")} />
        </div>
        <Field label="E-mail" icon="fa-regular fa-envelope" type="email" name="email" autoComplete="email" placeholder="Enter your e-mail" value={body.email} onChange={handleChange} invalid={invalid.includes("email")} />
        <Field label="Password" icon="fa-solid fa-lock" type="password" name="password" autoComplete="new-password" placeholder="Enter your password" value={body.password} onChange={handleChange} invalid={invalid.includes("password")} />
        <Button type="submit" loading={loading}>
          Sign Up
        </Button>
      </Form>
      <AuthNote>
        Already have an account? Let’s <Link href="/login">Login</Link>
      </AuthNote>
    </AuthLayout>
  );
}

export default Register;
