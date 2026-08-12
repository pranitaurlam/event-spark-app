import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { Chrome, Ticket } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/lib/auth";
import { FirebaseError } from "firebase/app";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Glasstix" },
      { name: "description", content: "Sign in to Glasstix to manage bookings, tickets and your wishlist." },
      { property: "og:title", content: "Login — Glasstix" },
      { property: "og:description", content: "Sign in to manage your event bookings and QR tickets." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <div className="gradient-mesh grid min-h-dvh place-items-center px-4 py-10">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-strong w-full max-w-md rounded-[1.75rem] p-8"
      >
        <Link to="/" className="mb-8 flex items-center gap-2">
          <span className="gradient-primary grid size-10 place-items-center rounded-2xl text-primary-foreground">
            <Ticket className="h-5 w-5" />
          </span>
          <span className="font-extrabold">Glasstix</span>
        </Link>
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to see your tickets and saved events.</p>

        <form
          className="mt-8 space-y-5"
          noValidate
          onSubmit={form.handleSubmit(async ({ email, password }) => {
            try {
              await login(email, password);
              toast.success("Signed in — welcome back!");
              navigate({ to: "/home" });
            } catch (error) {
              const message =
                error instanceof FirebaseError && error.code === "auth/invalid-credential"
                  ? "Incorrect email or password"
                  : "Something went wrong — please try again";
              toast.error(message);
            }
          })}
        >
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              placeholder="you@email.com"
              className="h-12 rounded-2xl"
              aria-invalid={!!form.formState.errors.email}
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-xs font-medium text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password">Password</Label>
              <button
                type="button"
                onClick={() => toast.info("Reset link sent to your email")}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <Input
              id="login-password"
              type="password"
              placeholder="••••••••"
              className="h-12 rounded-2xl"
              aria-invalid={!!form.formState.errors.password}
              {...form.register("password")}
            />
            {form.formState.errors.password && (
              <p className="text-xs font-medium text-destructive">{form.formState.errors.password.message}</p>
            )}
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full">
            Login
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or
          <span className="h-px flex-1 bg-border" />
        </div>

        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => toast.info("Google sign-in is not wired up in this demo")}
        >
          <Chrome className="h-4 w-4" /> Continue with Google
        </Button>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          New to Glasstix?{" "}
          <Link to="/register" className="font-semibold text-primary hover:underline">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}