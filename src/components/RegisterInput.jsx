import React from "react";
import PropTypes from "prop-types";
import useInput from "../hooks/useInput";
import { LocaleConsumer } from "../contexts/LocaleContext";

function RegisterInput({ onRegister }) {
  const [name, handleNameChange] = useInput("");
  const [email, handleEmailChange] = useInput("");
  const [password, handlePasswordChange] = useInput("");
  const [confirmPassword, handleConfirmPasswordChange] = useInput("");

  function onSubmitEventHandler(event) {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("Password dan konfirmasi password tidak sesuai");
      return;
    }

    const user = {
      name,
      email,
      password,
    };
    onRegister(user);
  }

  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <form onSubmit={onSubmitEventHandler} className="input-register">
            <label htmlFor="name">{locale === "id" ? "Nama" : "Name"}</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={handleNameChange}
            />

            <label htmlFor="email">
              {locale === "id" ? "Alamat Surel" : "Email"}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
            />

            <label htmlFor="pass">
              {locale === "id" ? "Kata Sandi" : "Password"}
            </label>
            <input
              id="pass"
              type="password"
              value={password}
              onChange={handlePasswordChange}
            />

            <label htmlFor="confirmPass">
              {locale === "id"
                ? "Konfirmasi Kata Sandi"
                : "Password Confirmation"}
            </label>

            <input
              id="confirmPass"
              type="password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
            />
            <button>{locale === "id" ? "Buat Akun" : "Create Account"}</button>
          </form>
        );
      }}
    </LocaleConsumer>
  );
}
RegisterInput.propTypes = {
  onRegister: PropTypes.func.isRequired,
};

export default RegisterInput;
