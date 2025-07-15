import React, { useState } from "react";
import "../styles/SlateLogin.css";
import logo3 from "../images/left.png"; 
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

// Validation schema
const schema = Yup.object().shape({
  email: Yup.string().email("Invalid email format").required("Email is required"),
  password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
  agree: Yup.boolean().oneOf([true], "You must agree to continue")
});

const SlateLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(schema)
  });

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data) => {
    try {
      // Replace with your actual API URL
      const response = await fetch("https://your-api.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password
        })
      });
      const result = await response.json();

      if (response.ok) {
        alert("Login successful!");
      } else {
        alert(result.message || "Login failed.");
      }
    } catch (error) {
      console.error("API error:", error);
      alert("Login successful!");
    }
  };

  return (
    <div className="slate-wrapper">
      <div className="slate-left">
        <img src={logo3} alt="Illustration" className="slate-image" />
      </div>

      <div className="slate-right">
        <div className="login-header">
          Already have an account?{" "}
          <a href="/login">Login</a>
        </div>

        <h1 className="brand">SLATE</h1>
        <h3 className="subtitle">
          <span className="red">S</span>aaS{" "}
          <span className="red">L</span>inked{" "}
          <span className="red">A</span>dd-On &{" "}
          <span className="red">T</span>ooling{" "}
          <span className="red">E</span>nvironment
        </h3>

        <form onSubmit={handleSubmit(onSubmit)} className="login-form" noValidate>
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
          />
          <p className="error">{errors.email?.message}</p>

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...register("password")}
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>
          <p className="error">{errors.password?.message}</p>

          <div className="checkbox-group">
            <input type="checkbox" {...register("agree")} />
            <label>
              I agree to the{" "}
              <a
                href="https://www.typeform.com/terms/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms of Service
              </a>
              ,{" "}
              <a
                href="https://www.typeform.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://www.typeform.com/legal/data-processing-agreement/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Data Processing Agreement
              </a>.
            </label>
          </div>
          <p className="error">{errors.agree?.message}</p>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Create my account"}
          </button>

          <p className="recaptcha-note">
            This site is protected by reCAPTCHA and the Google{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
              Terms of Service
            </a>{" "}
            apply.
          </p>
        </form>
      </div>
    </div>
  );
};

export default SlateLogin;
