import React, { useState } from 'react'
import { useRouter } from 'next/router';
import { toast } from "react-toastify";

import AuthLayout from '../../components/layout/AuthLayout'
import Button from '../../components/ui/Button'
import Field, { Form } from '../../components/ui/Field'
import { resetPassword } from '../../utils/axios'
import { errorMessage } from '../../utils/format'

function Reset() {

    const router = useRouter();

    const [password, setPassword] = useState("")
    const [confirm, setConfirm] = useState("")
    const [invalid, setInvalid] = useState(false)
    const [loading, setLoading] = useState(false)

    const change = (setValue) => (e) => {
        setInvalid(false)
        setValue(e.target.value)
    }

    const fail = (message) => {
        setInvalid(true)
        toast.error(message)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!password || !confirm) return fail("Data cannot be empty")
        if (password !== confirm) return fail("The two passwords are not the same")
        setLoading(true)
        resetPassword({
            keysChangePassword: parseInt(router.query.otp),
            newPassword: password,
            confirmPassword: confirm,
        })
            .then((res) => {
                toast.success(res.data.msg)
                router.push("/login")
            })
            .catch((err) => {
                setLoading(false)
                fail(errorMessage(err))
            })
    }

    return (
        <AuthLayout
            pageTitle="Reset Password"
            title="Did You Forget Your Password? Don’t Worry, You Can Reset Your Password in a Minute."
            text="Create a new password for your FazzPay account, then type it once more to confirm it."
            shortTitle="Reset Password"
        >
            <Form onSubmit={handleSubmit}>
                <Field label="New password" icon="fa-solid fa-lock" type="password" name="newPassword" autoComplete="new-password" placeholder="Create new password" value={password} onChange={change(setPassword)} invalid={invalid} />
                <Field label="Confirm password" icon="fa-solid fa-lock" type="password" name="confirmPassword" autoComplete="new-password" placeholder="Confirm new password" value={confirm} onChange={change(setConfirm)} invalid={invalid} />
                <Button type="submit" loading={loading}>Reset Password</Button>
            </Form>
        </AuthLayout>
    )
}

export default Reset
