import React from "react";
import styles from "./PinInput.module.css";

const LENGTH = 6;

export const isPin = (value) => value.length === LENGTH;

// The boxes always fill from the left, so typing has to continue after the last digit.
// Selected text is left alone: "select all" and retyping should still work.
const keepCaretAtEnd = ({ target }) => {
  const end = target.value.length;
  if (target.selectionStart === target.selectionEnd && target.selectionEnd !== end) target.setSelectionRange(end, end);
};

// One real, invisible input on top of six boxes: typing, pasting and deleting work like in any other input
function PinInput({ value, onChange, invalid = false }) {
  return (
    <div className={`${styles.pin} ${invalid ? styles.invalid : ""}`}>
      <input
        type="password"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
        aria-label="6 digit PIN"
        aria-invalid={invalid}
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, LENGTH))}
        onSelect={keepCaretAtEnd}
      />
      {Array.from({ length: LENGTH }, (_, index) => {
        const state = index < value.length ? styles.filled : index === value.length ? styles.next : "";
        return <span key={index} className={`${styles.box} ${state}`} aria-hidden="true" />;
      })}
    </div>
  );
}

export default PinInput;
