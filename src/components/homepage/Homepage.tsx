import { Link } from "react-router";

export default function Homepage() {
  return (
    <div className="flex flex-col h-svh items-center justify-center">
      <h1 className="text-3xl">Game Library</h1>
      <Link to="login">Login</Link>
      <Link to="signup">Signup</Link>
    </div>
  );
}
