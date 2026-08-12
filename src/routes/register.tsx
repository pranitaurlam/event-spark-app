import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { Ticket } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/lib/auth";
import { FirebaseError } from "firebase/app";

const schema = z
  .object({
    name: z.string().min(2, "Enter your full name"),
    email: z.string().min(1, "Email is required").email("Enter a valid email address"),
    phone: z.string().regex(/^[0-9]{10}$/, "Enter a 10-digit phone number"),
    password: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string(),
    terms: z.boolean().refine((v) => v, "You must accept the terms"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type FormValues = z.infer<typeof schema>;

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create your account — Glasstix" },
      { name: "description", content: "Register on Glasstix to book event tickets and save your favourites." },
      { property: "og:title", content: "Create your account — Glasstix" },
      { property: "og:description", content: "Join Glasstix to book tickets in seconds." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirmPassword: "", terms: false },
  });
  const err = form.formState.errors;

  const fields = [
    { id: "name" as const, label: "Full name", type: "text", placeholder: "Ananya Sharma" },
    { id: "email" as const, label: "Email", type: "email", placeholder: "you@email.com" },
    { id: "phone" as const, label: "Phone", type: "tel", placeholder: "9876543210" },
    { id: "password" as const, label: "Password", type: "password", placeholder: "••••••••" },
    { id: "confirmPassword" as const, label: "Confirm password", type: "password", placeholder: "••••••••" },
  ];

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
        <h1 className="text-3xl font-bold">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">Free to join. Tickets land in your wallet instantly.</p>

        <form
          className="mt-8 space-y-4"
          noValidate
          onSubmit={form.handleSubmit(async ({ name, email, password }) => {
            try {
              await register(name, email, password);
              toast.success("Account created — welcome to Glasstix!");
              navigate({ to: "/home" });
            } catch (error) {
              const message =
                error instanceof FirebaseError && error.code === "auth/email-already-in-use"
                  ? "An account with this email already exists"
                  : "Something went wrong — please try again";
              toast.error(message);
            }
          })}
        >
          {fields.map((f) => (
            <div key={f.id} className="space-y-2">
              <Label htmlFor={f.id}>{f.label}</Label>
              <Input
                id={f.id}
                type={f.type}
                placeholder={f.placeholder}
                className="h-12 rounded-2xl"
                aria-invalid={!!err[f.id]}
                {...form.register(f.id)}
              />
              {err[f.id] && <p className="text-xs font-medium text-destructive">{err[f.id]?.message}</p>}
            </div>
          ))}

          <div className="flex items-start gap-3 pt-1">
            <Checkbox
              id="terms"
              checked={form.watch("terms")}
              onCheckedChange={(v) => form.setValue("terms", v === true, { shouldValidate: true })}
              className="mt-0.5"
            />
            <Label htmlFor="terms" className="text-sm font-normal leading-snug text-muted-foreground">
              I accept the Terms of Service and Privacy Policy.
            </Label>
          </div>
          {err.terms && <p className="text-xs font-medium text-destructive">{err.terms.message}</p>}

          <Button type="submit" variant="hero" size="lg" className="w-full">
            Register
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Login instead
          </Link>
        </p>
      </motion.div>
    </div>
  );
}