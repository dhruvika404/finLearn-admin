"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./login.module.scss";
import Input from "@/components/input";
import { SignIn } from "@/api/auth";
import { toast } from "sonner";
import Image from "next/image";
import Button from "@/components/button";

const LoginBullImage = "/assets/images/login-bull.png";
const EmailIcon = "/assets/icons/email.svg";
const LockIcon = "/assets/icons/lock.svg";
const EyeOpenIcon = "/assets/icons/Eye.svg";
const EyeCloseIcon = "/assets/icons/lockeye.svg";
const GoogleIcon = "/assets/icons/google-icon.svg";
const RightIcon = "/assets/icons/right-white.svg";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  // Load saved credentials on component mount
  useEffect(() => {
    const rememberMe = localStorage.getItem("rememberMe") === "true";
    if (rememberMe) {
      const savedEmail = localStorage.getItem("savedEmail");
      const savedPassword = localStorage.getItem("savedPassword");

      if (savedEmail && savedPassword) {
        setFormData({
          email: savedEmail,
          password: savedPassword,
          rememberMe: true,
        });
      }
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let processedValue;

    if (type === "checkbox") {
      processedValue = checked;
    } else {
      processedValue = value.replace(/^\s+/, "");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await SignIn({
        email: formData.email,
        password: formData.password,
      });

      if (response.data) {
        const { token, user } = response.data.payload;
        localStorage.setItem("token", token);

        if (formData.rememberMe) {
          localStorage.setItem("rememberMe", "true");
          localStorage.setItem("savedEmail", formData.email);
          localStorage.setItem("savedPassword", formData.password);
        } else {
          localStorage.removeItem("rememberMe");
          localStorage.removeItem("savedEmail");
          localStorage.removeItem("savedPassword");
        }
        toast.success("Login Successfully");
        router.push("/dashboard");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (
      e.key === "Enter" &&
      (e.target.type === "email" ||
        e.target.type === "password" ||
        e.target.type === "text") &&
      !isLoading
    ) {
      handleSubmit(e);
    }
  };
  return (
    <div className={styles.loginpageWrapper}>
      <div className={styles.loginbox}>
        <form
          onSubmit={handleSubmit}
          onKeyDown={handleKeyDown}
          className={styles.box}
        >
          <div className={styles.contnet}>
            <h1>Administrator Login</h1>
          </div>
          <div className={styles.bottomSpacing}>
            <Input
              name="email"
              type="text"
              label="Email"
              placeholder="Enter your email address"
              icon={EmailIcon}
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />
          </div>
          <div className={styles.bottomSpacing}>
            <div className={styles.passwordInputWrapper}>
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                label="Password"
                placeholder="Enter your password"
                icon={LockIcon}
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                className={styles.passwordInput}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={styles.eyeButton}
              >
                {showPassword ? (
                  <Image
                    src={EyeOpenIcon}
                    alt="Eye Open"
                    width={20}
                    height={20}
                  />
                ) : (
                  <Image
                    src={EyeCloseIcon}
                    alt="Eye Close"
                    width={20}
                    height={20}
                  />
                )}
              </button>
            </div>
          </div>
          <div className={styles.checkboxText}>
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            <label>Remember me</label>
          </div>
          <div className={styles.loginButton}>
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
              {!isLoading && (
                <img src={RightIcon} alt="RightIcon" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
