import { useState } from "react";
import { supabase } from "../../supabaseClient";
import { Link } from "react-router";
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return setError(error.message);
    navigate("/dashboard");
  }

  return (
    <div className="flex flex-col h-svh items-center justify-center">
      <h1 className="text-3xl">Login</h1>
      <form className="flex flex-col" onSubmit={handleLogin}>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p>{error}</p>}
        <button>Login</button>
      </form>
      <Link to="signup">Signup</Link>
    </div>
  );
}
