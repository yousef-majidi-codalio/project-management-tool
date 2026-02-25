import React from "react";
import { Button, Card, CardBody, CardFooter, CardHeader, Checkbox, Input, Link } from "@heroui/react";

export default function Login() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [remember, setRemember] = React.useState(true);
    const handleLogin = () => {
      console.log({ email, remember });
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex items-center justify-center py-10">
      <Card className="w-full max-w-md rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-6 text-center">
      <h3 className="text-[var(--color-text)] text-xl font-semibold">Welcome back</h3>
      <p className="text-[var(--color-text)]/80 text-sm mt-1">Sign in to your workspace</p>
      </CardHeader>
      <CardBody className="px-6 pb-4 space-y-3">
      <Input labelPlacement="outside-top" label="Email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-11", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" type="password" label="Password" value={password} onValueChange={setPassword} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-11", input: "text-[var(--color-text)]" }} />
      <div className="flex items-center justify-between pt-1">
      <Checkbox isSelected={remember} onValueChange={setRemember}>
      <span className="text-[var(--color-text)] text-sm">Remember me</span>
      </Checkbox>
      <Link className="text-[var(--color-primary-light)] text-sm" href="#">Forgot password?</Link>
      </div>
      </CardBody>
      <CardFooter className="px-6 pb-6 flex flex-col gap-3">
      <Button onPress={handleLogin} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] h-11">Sign in</Button>
      <p className="text-[var(--color-text)]/80 text-sm text-center">Don't have an account? <Link className="text-[var(--color-primary-light)]" href="/signup">Sign up</Link></p>
      </CardFooter>
      </Card>
      </section>
      </div>
    </div>
  );
}
