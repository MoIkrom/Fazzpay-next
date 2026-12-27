import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

import AuthLayout, { AuthNote } from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Field, { Form } from "../../components/ui/Field";
import authActions from "../../redux/actions/auth";
import { login } from "../../utils/axios";
import { errorMessage } from "../../utils/format";
import css from "../../styles/Login.module.css";

function Login() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [loading, setLoading] = useState(false);

  // When a login expires, the data of that account is still in the browser
  useEffect(() => {
    if (!Cookies.get("token")) dispatch(authActions.forgetAccount());
  }, [dispatch]);

  // The link in the confirmation e-mail ends here
  const { verified } = router.query;
  useEffect(() => {
    if (verified === "1") toast.success("Your e-mail is confirmed. You can log in now.", { toastId: "verified", autoClose: 6000 });
    if (verified === "0") toast.error("This link has expired. Log in to get a new one.", { toastId: "verified", autoClose: 6000 });
  }, [verified]);

  const change = (setValue) => (event) => {
    setInvalid(false);
    setValue(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      setInvalid(true);
      return toast.error("Data cannot be empty");
    }
    setLoading(true);
    login({ email, password })
      .then((res) => {
        const { id, token, pin } = res.data.data;
        Cookies.set("id", id);
        Cookies.set("token", token);
        // Don't show the account that was used before
        dispatch(authActions.forgetAccount());
        dispatch(authActions.userThunk(id));
        toast.success("Success Login");
        // New accounts have to create a PIN first
        router.replace(pin === null ? "/pin" : "/home");
      })
      .catch((err) => {
        setInvalid(true);
        setLoading(false);
        toast.error(errorMessage(err));
      });
  };

  return (
    <AuthLayout
      pageTitle="Login"
      title="Start Accessing Banking Needs With All Devices and All Platforms With 30.000+ Users"
      text="Transferring money is easier than ever, you can access FazzPay wherever you are. Desktop, laptop, mobile phone? We cover all of that for you!"
      shortTitle="Login"
      shortText="Login to your existing account to access all the features in FazzPay."
    >
      <Form onSubmit={handleSubmit}>
        <Field label="E-mail" icon="fa-regular fa-envelope" type="email" name="email" autoComplete="email" placeholder="Enter your e-mail" value={email} onChange={change(setEmail)} invalid={invalid} />
        <Field label="Password" icon="fa-solid fa-lock" type="password" name="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={change(setPassword)} invalid={invalid} />
        <Link href="/resetpassword" className={css.forgot}>
          Forgot Password?
        </Link>
        <Button type="submit" loading={loading}>
          Login
        </Button>
      </Form>
      <AuthNote>
        Don’t have an account? Let’s <Link href="/register">Sign Up</Link>
      </AuthNote>
    </AuthLayout>
  );
}

export default Login;
