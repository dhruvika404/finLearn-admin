import React, { useRef, useState } from "react";
import styles from "./emailModal.module.scss";
import CloseIcon from "@/icons/closeIcon";
import Input from "@/components/input";
import OutlineButton from "@/components/outlineButton";
import Button from "@/components/button";
const Close = "/assets/icons/close.svg";
const SaveIcon = "/assets/icons/save.svg";

const PHONE_FIELDS = ["phoneNo", "chatNumber", "whatsAppLink"];
const EMAIL_FIELDS = ["email"];
const PHONE_REGEX = /^\+?[0-9]{7,10}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailModal({
  onSave,
  onClose,
  label,
  currentField,
  utilitySettings,
  fieldLabels,
}) {
  const formRef = useRef(null);
  const [fieldError, setFieldError] = useState("");

  const isPhoneField = PHONE_FIELDS.includes(currentField);
  const isEmailField = EMAIL_FIELDS.includes(currentField);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentField) return;

    const formData = new FormData(formRef.current);
    const value = formData.get(currentField);

    // Phone number validation
    if (isPhoneField && value) {
      if (!PHONE_REGEX.test(value.trim())) {
        setFieldError("Enter a valid phone number.");
        return;
      }
    }

    // Email validation
    if (isEmailField && value) {
      if (!EMAIL_REGEX.test(value.trim())) {
        setFieldError("Please enter a valid email address.");
        return;
      }
    }

    if (value) {
      onSave(currentField, value);
    }
  };

  // Block non-numeric / non-+ characters in phone fields
  const handlePhoneKeyDown = (e) => {
    const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Home", "End"];
    if (allowed.includes(e.key)) return;
    // Allow + only at position 0
    if (e.key === "+" && e.target.selectionStart === 0) return;
    // Block anything that isn't a digit
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault(); 
    }
  };

  return (
    <div className={styles.emailModalWrapper}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2>{label}</h2>
          <div className={styles.closeIcon} onClick={onClose}>
            <CloseIcon />
          </div>
        </div>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className={styles.modalBody}
        >
          <Input
            label={label}
            name={currentField || ""}
            defaultValue={currentField ? utilitySettings[currentField] : ""}
            placeholder={`Enter ${
              currentField ? fieldLabels[currentField].toLowerCase() : "value"
            }`}
            type={isPhoneField ? "tel" : isEmailField ? "email" : "text"}
            maxLength={isPhoneField ? 15 : undefined}
            onKeyDown={isPhoneField ? handlePhoneKeyDown : undefined}
            onChange={(e) => {
              e.target.value = e.target.value.trimStart();
              if (fieldError) setFieldError("");
            }}
            error={fieldError}
            required
          />

          <div className={styles.buttonRightAlignment}>
            <OutlineButton text="Cancel" icon={Close} onClick={onClose} />
            <Button text="Save" icon={SaveIcon} type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
}
