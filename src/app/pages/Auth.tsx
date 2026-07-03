import { useState } from "react";
import { useNav } from "../router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Separator } from "../components/ui/separator";

type Mode = "login" | "signup" | "forgot";

export function Auth({ initialMode = "login" }: { initialMode?: Mode }) {
  const { navigate, setLoggedIn } = useNav();
  const [mode, setMode] = useState<Mode>(initialMode);

  const title = mode === "login" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password";
  const sub =
    mode === "login"
      ? "Continue browsing curated listings."
      : mode === "signup"
      ? "Join enthusiasts, collectors, and drivers."
      : "We’ll send a reset link to your email.";

  const submit = () => {
    setLoggedIn(true);
    navigate({ name: "home" });
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-9rem)] max-w-md flex-col justify-center px-5 py-16">
      <div className="rounded-3xl border border-border bg-background p-8 md:p-10">
        <h1 style={{ fontSize: "1.625rem", letterSpacing: "-0.02em", fontWeight: 500 }}>{title}</h1>
        <p className="mt-2 text-muted-foreground" style={{ fontSize: "0.9375rem" }}>{sub}</p>

        {mode !== "forgot" && (
          <>
            <div className="mt-7 space-y-3">
              <Button variant="outline" className="h-12 w-full justify-center rounded-full border-border bg-background">
                Continue with Google
              </Button>
              <Button variant="outline" className="h-12 w-full justify-center rounded-full border-border bg-background">
                Continue with Apple
              </Button>
            </div>
            <div className="my-6 flex items-center gap-4">
              <Separator className="flex-1" />
              <span className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>or</span>
              <Separator className="flex-1" />
            </div>
          </>
        )}

        <div className="space-y-3">
          <Input placeholder="Email" className="h-12 rounded-xl bg-background" />
          {mode !== "forgot" && <Input type="password" placeholder="Password" className="h-12 rounded-xl bg-background" />}
          <Button onClick={submit} className="h-12 w-full rounded-full bg-foreground text-background hover:bg-foreground/90">
            {mode === "login" ? "Login" : mode === "signup" ? "Create account" : "Send reset link"}
          </Button>
        </div>

        <div className="mt-6 text-center text-muted-foreground" style={{ fontSize: "0.875rem" }}>
          {mode === "login" && (
            <>
              <button onClick={() => setMode("forgot")} className="hover:text-foreground">Forgot password?</button>
              <div className="mt-2">
                New here?{" "}
                <button onClick={() => setMode("signup")} className="text-foreground">Create an account</button>
              </div>
            </>
          )}
          {mode === "signup" && (
            <div>
              Already have one?{" "}
              <button onClick={() => setMode("login")} className="text-foreground">Login</button>
            </div>
          )}
          {mode === "forgot" && (
            <button onClick={() => setMode("login")} className="text-foreground">Back to login</button>
          )}
        </div>
      </div>
    </div>
  );
}
