export const rupiah = (value) => `IDR ${(Number(value) || 0).toLocaleString("id-ID")}`;

// "0012a3" -> "123": keeps money inputs to plain digits, short enough to stay exact as a number
export const toDigits = (value) => value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 12);

export const groupDigits = (digits) => (digits ? Number(digits).toLocaleString("id-ID") : "");

export const formatDateTime = (date) => {
  const day = date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const time = date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `${day} - ${time}`;
};

export const fullName = (first, last) => [first, last].filter(Boolean).join(" ");

// Turns any request error into text that is safe to show, including when the server never answered
export const errorMessage = (error) => {
  const msg = error?.response?.data?.msg;
  if (typeof msg === "string" && msg) return msg;
  const status = error?.response?.status;
  if (!status || status >= 500) return "We can’t reach the FazzPay server right now. Please try again later.";
  return "Something went wrong. Please try again.";
};
