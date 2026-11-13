import { useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../supabaseClient";
import { Link } from "react-router";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSignup(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (confirmPassword !== password) {
      setError("Passwords do not match!");
      return;
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) return setError(error.message);
    navigate("/login");
  }
  return (
    <div className="flex flex-col h-svh items-center justify-center">
      <h1 className="text-3xl">Signup</h1>
      <form onSubmit={handleSignup} className="flex flex-col gap-y-2">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          id="email"
          required
          className="border-1 border-black"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          onChange={(e) => setPassword(e.target.value)}
          className="border-1 border-black"
          required
        />
        <label htmlFor="confirm_password">Confirm Password</label>
        <input
          type="password"
          id="confirm_password"
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="border-1 border-black"
          required
        />
        {error && <p>{error}</p>}
        <button>Sign up</button>
      </form>
      <Link to="/login">Sign in</Link>
    </div>
  );
}
