import React from 'react'
import Image from 'next/image'


import css from "./Dashboard.module.css"

// import image
import pic_phone from "../../assets/dashboard/picture_phone.png"

function Dashboard() {
    return (
        <aside className={css.content_left}>
            <div className={css.detail_left}>
                <p className={css.title_fazzpay}>FazzPay</p>
                <Image src={pic_phone} alt="" priority />
                <p className={css.title_app}>The App That Covers Your Banking Needs.</p>
                <p className={css.title_desc}>FazzPay is an application focused on banking needs for all users
                    in the world. Always updated and always following world trends.
                    5000+ users register in FazzPay every day with worldwide
                    user coverage.</p>
            </div>
        </aside>
    )
}

export default Dashboard
