import { Button, Card, Input } from "pixel-retroui";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { login } from "../services/authService";

function Login() {
  const authContext = useAuth();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLoginButtonClick = async () => {
    const response = await login({ email: email, password: password });
    authContext?.login(response.access_token);
  };

  return (
    <div className="h-screen flex items-center">
      <Card className="m-auto flex flex-col w-2/5 p-8">
        <p className="mb-8 text-lg font-bold">Enter your credentials</p>
        <div className="mb-4">
          <p>Email:</p>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
        <a href="/signup" className="mt-12 underline font-bold">
          Create an account
        </a>
      </Card>
    </div>
  );
}

export default Login;
