import { Button, Card, Input } from "pixel-retroui";
import { useState } from "react";
import { createUser } from "../services/userService";

function Signup() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [passwordRepeat, setPasswordRepeat] = useState<string>("");

  const handleSignupButtonClick = async () => {
    await createUser({ email: email, password: password });
  };

  return (
    <div className="h-screen flex items-center">
      <Card className="m-auto flex flex-col w-2/5 p-8">
        <p className="mb-8 text-lg font-bold">Enter your information</p>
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
        <div className="mb-4">
          <p>Password (Again):</p>
          <Input
            type="password"
            value={passwordRepeat}
            onChange={(e) => setPasswordRepeat(e.target.value)}
          ></Input>
        </div>
        <Button onClick={handleSignupButtonClick}>Signup</Button>
        <a href="/login" className="mt-12 underline font-bold">
          Login
        </a>
      </Card>
    </div>
  );
}

export default Signup;
