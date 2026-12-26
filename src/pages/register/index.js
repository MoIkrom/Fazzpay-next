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
  // "empty" marks the blank fields, "rejected" marks the e-mail (the usual reason the server says no)
  const [problem, setProblem] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setProblem("");
    setBody({ ...body, [event.target.name]: event.target.value });
  };

  const isInvalid = (name) => (problem === "empty" && !body[name]) || (problem === "rejected" && name === "email");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (Object.values(body).some((value) => !value)) {
      setProblem("empty");
      return toast.error("Data cannot be empty");
    }
    setLoading(true);
    register(body)
      .then((res) => {
        toast.success(`Register success ${body.firstName}`);
        toast.success(res.data.msg, { autoClose: 6000 });
        router.push("/login");
      })
      .catch((err) => {
        setProblem("rejected");
        setLoading(false);
        toast.error(errorMessage(err));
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
          <Field label="First name" icon="fa-regular fa-user" name="firstName" autoComplete="given-name" placeholder="Your firstname" value={body.firstName} onChange={handleChange} invalid={isInvalid("firstName")} />
          <Field label="Last name" icon="fa-regular fa-user" name="lastName" autoComplete="family-name" placeholder="Your lastname" value={body.lastName} onChange={handleChange} invalid={isInvalid("lastName")} />
        </div>
        <Field label="E-mail" icon="fa-regular fa-envelope" type="email" name="email" autoComplete="email" placeholder="Enter your e-mail" value={body.email} onChange={handleChange} invalid={isInvalid("email")} />
        <Field label="Password" icon="fa-solid fa-lock" type="password" name="password" autoComplete="new-password" placeholder="Enter your password" value={body.password} onChange={handleChange} invalid={isInvalid("password")} />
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
