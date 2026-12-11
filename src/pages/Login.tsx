import { Button, Card, Input } from "pixel-retroui";
import { useState } from "react";
import { login } from "../services/authService";

function Login() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLoginButtonClick = async () => {
    const response = await login({ username: username, password: password });
    localStorage.setItem("access_token", response.access_token);
  };

  return (
    <div className="h-screen flex items-center">
      <Card className="m-auto flex flex-col w-2/5 p-8">
        <p className="mb-8 text-lg font-bold">Enter your credentials</p>
        <div className="mb-4">
          <p>Email:</p>
          <Input
            type="email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          ></Input>
        </div>
        <div className="mb-4">
          <p>Password:</p>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></Input>
        </div>
        <Button onClick={handleLoginButtonClick}>Login</Button>
        <a href="/" className="mt-12 underline font-bold">
          Create an account
        </a>
      </Card>
    </div>
  );
}

export default Login;
