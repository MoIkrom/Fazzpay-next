import React, { useState } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import { Form } from "../../components/ui/Field";
import PinInput, { isPin } from "../../components/ui/PinInput";
import api from "../../utils/axios";
import { errorMessage } from "../../utils/format";

function Pin() {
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
            router.push("/pin/success");
         })
         .catch((err) => {
            setInvalid(true);
            setLoading(false);
            toast.error(errorMessage(err));
         });
   };

   return (
      <AuthLayout
         pageTitle="Create PIN"
         title="Secure Your Account, Your Wallet, and Your Data With 6 Digits PIN That You Created Yourself."
         text="Create 6 digits pin to secure all your money and your data in FazzPay app. Keep it secret and don’t tell anyone about your FazzPay account password and the PIN."
         shortTitle="Create Security PIN"
         shortText="Create a PIN that contains 6 digits number for security purpose in FazzPay."
      >
         <Form onSubmit={handleSubmit}>
            <PinInput value={pin} onChange={handleChange} invalid={invalid} />
            <Button type="submit" loading={loading}>
               Confirm
            </Button>
         </Form>
      </AuthLayout>
   );
}

export default Pin;
