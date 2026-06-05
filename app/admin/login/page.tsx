"use client";

import { useActionState } from "react";
import { Loader2, Lock } from "lucide-react";
import { loginAdmin } from "@/lib/actions";

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(loginAdmin, null);

  return (
    <div className="container grid min-h-[70vh] place-items-center py-12">
      <form action={action} className="plan-panel w-full max-w-md p-8">
        <div className="grid h-12 w-12 place-items-center bg-ink text-paper"><Lock size={22} /></div>
        <h1 className="mt-5 font-display text-4xl font-semibold">Admin Ash District</h1>
        <p className="mt-2 text-sm text-taupe">Connexion securisee au back office.</p>
        {state?.error && <div className="mt-5 rounded-md bg-red-50 p-3 text-sm text-red-700">{state.error}</div>}
        <div className="mt-6 grid gap-4">
          <label><span className="label mb-2 block">Email</span><input className="input" name="email" type="email" defaultValue="admin@ashdistrict.com" required /></label>
          <label><span className="label mb-2 block">Mot de passe</span><input className="input" name="password" type="password" required /></label>
          <button className="btn-primary" disabled={pending}>
            {pending && <Loader2 className="animate-spin" size={18} />}
            Se connecter
          </button>
        </div>
      </form>
    </div>
  );
}
