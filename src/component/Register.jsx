import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth";

function Register() {
  const [fullname, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState({ type: "", message: "" });
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const data = { fullname, email, password };
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await register(data);
      if (res.data) {
        setStatus({
          type: "success",
          message: "Account created successfully. You can login now.",
        });
        navigate("/");
        setFullName("");
        setEmail("");
        setPassword("");
        setOpen(false);
      }
    } catch (error) {
      console.error(
        "Error occurred while registering:",
        error.response?.data || error.message,
      );
      setStatus({
        type: "error",
        message: "Registration failed. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-br from-slate-100 via-cyan-50 to-blue-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md flex flex-col gap-4 bg-white/95 border border-slate-200 rounded-2xl p-7 shadow-[0_18px_45px_rgba(15,23,42,0.12)]"
        noValidate
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-center text-3xl font-semibold text-slate-800">
            Create Account
          </h1>
          <p className="text-center text-sm text-slate-500">
            Fill in the details below to get started.
          </p>
        </div>

        {status.message ? (
          <p
            className={`rounded-lg px-3 py-2 text-sm border ${
              status.type === "error"
                ? "bg-red-50 text-red-700 border-red-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200"
            }`}
          >
            {status.message}
          </p>
        ) : null}

        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="fullName"
          >
            Full Name
          </label>
          <input
            value={fullname}
            onChange={(e) => setFullName(e.target.value)}
            className="input"
            type="text"
            id="fullName"
            placeholder="John Doe"
            autoComplete="name"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            type="email"
            id="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="password"
          >
            Password
          </label>
          <div className="relative flex items-center">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input pr-14"
              type={open ? "text" : "password"}
              id="password"
              placeholder="Create a strong password"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="absolute right-3 text-xs font-semibold text-slate-500 hover:text-slate-700"
              onClick={() => setOpen(!open)}
            >
              {open ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Link
            className="text-sm text-blue-700 hover:text-blue-800 hover:underline"
            to="/"
          >
            Already have an account? Login
          </Link>
          <button className="btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Register"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
