import React from 'react'
import Link from 'next/link'

import AuthLayout from '../../components/layout/AuthLayout'
import { buttonClass } from '../../components/ui/Button'
import css from "../../styles/Success.module.css"

function Success() {
    return (
        <AuthLayout
            pageTitle="PIN Created"
            icon={<i className={`fa-solid fa-circle-check ${css.icon}`} aria-hidden="true"></i>}
            title="Your PIN Was Successfully Created"
            text="Your PIN was successfully created and you can now access all the features in FazzPay."
        >
            <Link href="/home" className={buttonClass("primary", css.action)}>Go To Dashboard</Link>
        </AuthLayout>
    )
}

export default Success
