"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiUrls } from "@/app/utils/apiUrl";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

interface AuthButtonsProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  mode: "login" | "signup";
}

export const AuthButtons: React.FC<AuthButtonsProps> = ({
  mode,
  open,
  setOpen,
}) => {
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />

        <Dialog.Popup
          className="
            fixed left-1/2 top-1/2 z-50
            w-[calc(100%-2rem)] max-w-md
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border bg-background
            p-6 shadow-2xl outline-none duration-200
            data-[starting-style]:scale-95
            data-[starting-style]:opacity-0
          "
        >
          <Dialog.Close
            className="
              absolute right-4 top-4 rounded-md p-1
              text-muted-foreground
              hover:bg-muted hover:text-foreground
            "
            aria-label="Close"
          >
            ✕
          </Dialog.Close>

          {mode === "login" ? (
            <LoginForm onSignup={() => setOpen(false)} />
          ) : (
            <SignupForm onLogin={() => setOpen(false)} />
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

/* =========================================================
   LOGIN FORM
========================================================= */

function LoginForm({ onSignup, onClose }: { onSignup: () => void; onClose?: () => void }) {

 const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlelogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const payload = {
      username: email,
      password : password,
    };
    console.log("Login payload:", payload);

    try {
    

      const response = await fetch(apiUrls.login, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // const data = await response.json();

      const res = await response.json();

      if (!response.ok) {
        throw new Error(res?.message || "Login failed");
      }

      // ✅ Token save karo
      if (res?.token) {
        window.sessionStorage.setItem("token", res.token);
      }

      // ✅ Success toast
      toast.success("Authenticated. Redirecting...");

      // ✅ Simple redirect — no role check
      setTimeout(() => {
        onClose?.();
      router.push("/dashboard");
      }, 600);


     
      
    } catch (error) {
      console.error("Login error:", error);

      setError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }

  
  };

    return (
      <div className="space-y-6">
        <div className="space-y-2 pr-8">
          <Dialog.Title className="text-2xl font-semibold tracking-tight">
            Welcome back
          </Dialog.Title>

          <Dialog.Description className="text-sm text-muted-foreground">
            Log in to your account to continue.
          </Dialog.Description>
        </div>

        <form className="space-y-4" onSubmit={handlelogin}>
          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="login-email" className="text-sm font-medium">
              Email or Mobile or Username
            </label>

            <Input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              maxLength={30}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-sm font-medium">
                Password
              </label>

              <button
                type="button"
                className="text-xs text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Input
              id="login-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Logging in..." : "Log In"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onSignup}
            className="font-medium text-primary hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    );
}

function SignupForm({ onLogin }: { onLogin: () => void }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthday, setBirthday] = useState("");
  const [gender, setGender] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    /* ============================================
       FIRST NAME
    ============================================ */

    const trimmedFirstName = firstName.trim();

    if (!trimmedFirstName) {
      setError("First name is required.");
      return;
    }

    if (trimmedFirstName.length > 20) {
      setError("First name must be 20 characters or less.");
      return;
    }

    if (!/^[a-zA-Z\s'-]+$/.test(trimmedFirstName)) {
      setError("First name contains invalid characters.");
      return;
    }

    /* ============================================
       LAST NAME
    ============================================ */

    const trimmedLastName = lastName.trim();

    if (!trimmedLastName) {
      setError("Last name is required.");
      return;
    }

    if (trimmedLastName.length > 20) {
      setError("Last name must be 20 characters or less.");
      return;
    }

    if (!/^[a-zA-Z\s'-]+$/.test(trimmedLastName)) {
      setError("Last name contains invalid characters.");
      return;
    }

    /* ============================================
       BIRTHDAY
    ============================================ */

    if (!birthday) {
      setError("Birthday is required.");
      return;
    }

    const birthDate = new Date(birthday);
    const today = new Date();

    if (isNaN(birthDate.getTime())) {
      setError("Please enter a valid birthday.");
      return;
    }

    if (birthDate > today) {
      setError("Birthday cannot be in the future.");
      return;
    }

    // Minimum age: 13
    const minimumBirthDate = new Date(
      today.getFullYear() - 13,
      today.getMonth(),
      today.getDate(),
    );

    if (birthDate > minimumBirthDate) {
      setError("You must be at least 13 years old.");
      return;
    }

    /* ============================================
       GENDER
    ============================================ */

    if (!gender) {
      setError("Please select your gender.");
      return;
    }

    /* ============================================
       MOBILE NUMBER
    ============================================ */

    if (!/^[1-9]\d{9}$/.test(mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    /* ============================================
       USERNAME
    ============================================ */

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setError("Username is required.");
      return;
    }

    if (trimmedUsername.length < 3 || trimmedUsername.length > 20) {
      setError("Username must be between 3 and 20 characters.");
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(trimmedUsername)) {
      setError("Username can contain only letters, numbers, and underscores.");
      return;
    }

    /* ============================================
       EMAIL
    ============================================ */

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Email is required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    /* ============================================
       PASSWORD
    ============================================ */

    if (!password) {
      setError("Password is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    /* ============================================
       CONFIRM PASSWORD
    ============================================ */

    if (!confirmPassword) {
      setError("Please confirm your password.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    /* ============================================
       PAYLOAD
    ============================================ */

    const payload = {
      firstname: trimmedFirstName,
      lastname: trimmedLastName,
      birthday,
      gender,
      mobile: mobileNumber,
      username: trimmedUsername,
      email: trimmedEmail,
      password,
      confirmPassword,
    };

    console.log("Signup payload:", payload);

    setLoading(true);

    try {
      const response = await fetch(apiUrls.signup, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      console.log("Signup response:", data);

      if (!response.ok) {
        throw new Error(data?.message || "Signup failed");
      }

      console.log("Signup successful:", data);

      setSuccess("Account created successfully!");

      // If your API returns a token:
      // localStorage.setItem("token", data.token);
    } catch (error) {
      console.error("Signup error:", error);

      setError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 pr-8">
        <Dialog.Title className="text-2xl font-semibold tracking-tight">
          Create an account
        </Dialog.Title>

        <Dialog.Description className="text-sm text-muted-foreground">
          Enter your details to create your account.
        </Dialog.Description>
      </div>

      <form className="space-y-4" onSubmit={handleSignup}>
        {/* ==========================================
            FIRST NAME
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-first-name" className="text-sm font-medium">
            First Name
          </label>

          <Input
            id="signup-first-name"
            type="text"
            placeholder="John"
            value={firstName}
            maxLength={20}
            onChange={(e) => {
              const value = e.target.value;

              if (/^[a-zA-Z\s'-]*$/.test(value)) {
                setFirstName(value);
              }
            }}
            required
          />
        </div>

        {/* ==========================================
            LAST NAME
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-last-name" className="text-sm font-medium">
            Last Name
          </label>

          <Input
            id="signup-last-name"
            type="text"
            placeholder="Doe"
            value={lastName}
            maxLength={20}
            onChange={(e) => {
              const value = e.target.value;

              if (/^[a-zA-Z\s'-]*$/.test(value)) {
                setLastName(value);
              }
            }}
            required
          />
        </div>

        {/* ==========================================
            BIRTHDAY
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-birthday" className="text-sm font-medium">
            Birthday
          </label>

          <Input
            id="signup-birthday"
            type="date"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            required
          />
        </div>

        {/* ==========================================
            GENDER
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-gender" className="text-sm font-medium">
            Gender
          </label>

          <select
            id="signup-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
            className="
              flex h-10 w-full rounded-md border
              border-input bg-background px-3 py-2
              text-sm ring-offset-background
              focus:outline-none focus:ring-2
              focus:ring-ring focus:ring-offset-2
            "
          >
            <option value="">Select gender</option>

            <option value="MALE">Male</option>

            <option value="FEMALE">Female</option>

            <option value="OTHER">Other</option>

            <option value="PREFER_NOT_TO_SAY">Prefer not to say</option>
          </select>
        </div>

        {/* ==========================================
            MOBILE NUMBER
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-mobile" className="text-sm font-medium">
            Mobile Number
          </label>

          <Input
            id="signup-mobile"
            type="tel"
            placeholder="1234567890"
            value={mobileNumber}
            maxLength={10}
            inputMode="numeric"
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");

              if (value.length <= 10) {
                setMobileNumber(value);
              }
            }}
            required
          />

          <p className="text-xs text-muted-foreground">
            Enter exactly 10 digits.
          </p>
        </div>

        {/* ==========================================
            USERNAME
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-username" className="text-sm font-medium">
            Username
          </label>

          <Input
            id="signup-username"
            type="text"
            placeholder="john_doe"
            value={username}
            maxLength={20}
            onChange={(e) => {
              const value = e.target.value;

              if (/^[a-zA-Z0-9_]*$/.test(value)) {
                setUsername(value);
              }
            }}
            required
          />

          <p className="text-xs text-muted-foreground">
            3–20 characters. Letters, numbers and underscores only.
          </p>
        </div>

        {/* ==========================================
            EMAIL
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-email" className="text-sm font-medium">
            Email
          </label>

          <Input
            id="signup-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* ==========================================
            PASSWORD
        ========================================== */}

        <div className="space-y-2">
          <label htmlFor="signup-password" className="text-sm font-medium">
            Password
          </label>

          <Input
            id="signup-password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <p className="text-xs text-muted-foreground">Minimum 8 characters.</p>
        </div>

        {/* ==========================================
            CONFIRM PASSWORD
        ========================================== */}

        <div className="space-y-2">
          <label
            htmlFor="signup-confirm-password"
            className="text-sm font-medium"
          >
            Confirm Password
          </label>

          <Input
            id="signup-confirm-password"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        {/* ==========================================
            ERROR
        ========================================== */}

        {error && <p className="text-sm text-red-500">{error}</p>}

        {/* ==========================================
            SUCCESS
        ========================================== */}

        {success && <p className="text-sm text-green-600">{success}</p>}

        {/* ==========================================
            SUBMIT
        ========================================== */}

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onLogin}
          className="font-medium text-primary hover:underline"
        >
          Log in
        </button>
      </p>
    </div>
  );
}

/* =========================================================
   SIGNUP FORM
========================================================= */
