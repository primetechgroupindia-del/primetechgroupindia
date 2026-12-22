import React, { useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import { Btn, inputBase, useT } from "./ui";
import { useCMS } from "../cms/CMSProvider";

export const Login: React.FC = () => {
  const t = useT();
  const cms = useCMS();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      cms.login(data.token, data.email);
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setBusy(true);
    setError("");
    try {
      const { signInWithGoogle } = await import("../lib/auth");
      const { user } = await signInWithGoogle();
      const idToken = await user.getIdToken();
      const res = await fetch("/api/admin/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Google login failed");
      cms.login(data.token, data.email);
    } catch (err: any) {
      setError(err.message || "Google login failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${t.page}`}>
      <div className={`w-full max-w-md rounded-3xl p-8 shadow-2xl ${t.card}`}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-700 text-white flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black">Super Admin</h1>
            <p className={`text-xs ${t.muted}`}>Prime Tech Group – website control panel</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className={`block text-xs font-bold mb-1 ${t.muted}`}>Password</label>
            <div className="relative">
              <KeyRound className={`absolute left-3 top-2.5 w-4 h-4 ${t.muted}`} />
              <input
                type="password"
                autoFocus
                autoComplete="current-password"
                className={`${inputBase} ${t.input} pl-9`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Super Admin password"
              />
            </div>
          </div>
          {error && <p className="text-sm font-semibold text-red-500">{error}</p>}
          <Btn variant="primary" className="w-full" disabled={busy || !password} type="submit">
            {busy ? "Please wait…" : "Log in"}
          </Btn>
        </form>
        <div className={`my-5 flex items-center gap-3 text-xs ${t.muted}`}>
          <span className={`flex-1 border-t ${t.border}`} /> or <span className={`flex-1 border-t ${t.border}`} />
        </div>
        <Btn className="w-full" onClick={google} disabled={busy}>
          Continue with Google (authorized accounts only)
        </Btn>
        <a href="/" className={`block text-center text-xs mt-6 ${t.accent}`}>
          ← Back to website
        </a>
      </div>
    </div>
  );
};

export default Login;
