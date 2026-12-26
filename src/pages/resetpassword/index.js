import React, { useState } from 'react'
import Link from 'next/link'
import { toast } from "react-toastify";

import AuthLayout, { AuthNote } from '../../components/layout/AuthLayout'
import Button from '../../components/ui/Button'
import Field, { Form } from '../../components/ui/Field'
import { forgotPassword } from '../../utils/axios'
import { errorMessage } from '../../utils/format'

function Resetpassword() {

    const [email, setEmail] = useState("")
    const [invalid, setInvalid] = useState(false)
    const [loading, setLoading] = useState(false)

    const changeHandler = (e) => {
        setInvalid(false)
        setEmail(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email) {
            setInvalid(true)
            return toast.error("Data cannot be empty")
        }
        setLoading(true)
        // The link in the e-mail has to lead back to the site this page is open on
        forgotPassword({ email, linkDirect: `${window.location.origin}/resetpassword` })
            .then((res) => toast.success(res.data.msg))
            .catch((err) => {
                setInvalid(true)
                toast.error(errorMessage(err))
            })
            .finally(() => setLoading(false))
    }

    return (
        <AuthLayout
            pageTitle="Reset Password"
            title="Did You Forget Your Password? Don’t Worry, You Can Reset Your Password in a Minute."
            text="To reset your password, type your e-mail and we will send you a link that takes you to the reset password screen."
            shortTitle="Reset Password"
            shortText="Enter your FazzPay e-mail so we can send you a password reset link."
        >
            <Form onSubmit={handleSubmit}>
                <Field label="E-mail" icon="fa-regular fa-envelope" type="email" name="email" autoComplete="email" placeholder="Enter your e-mail" value={email} onChange={changeHandler} invalid={invalid} />
                <Button type="submit" loading={loading}>Confirm</Button>
            </Form>
            <AuthNote>Remember your password? <Link href="/login">Login</Link></AuthNote>
        </AuthLayout>
    )
}

export default Resetpassword
