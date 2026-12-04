import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

export function EmailSignInForm({ onSignedIn, disabled = false }: { onSignedIn: () => Promise<void>; disabled?: boolean }) {
  const [email, setEmail] = useState("abdelimmo@gmail.com");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || disabled) return;
    setLoading(true);
    setError("");
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (authError) {
        setError(authError.code === "email_not_confirmed" ? "Confirmez votre adresse e-mail avant de vous connecter." : "Connexion impossible. Vérifiez votre e-mail et votre mot de passe.");
        return;
      }
      setPassword("");
      await onSignedIn();
    } catch {
      setError("La connexion n’a pas abouti. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={(event) => void submit(event)} className="mt-7 space-y-5">
      <div className="space-y-2">
        <label htmlFor="owner-email" className="text-sm font-semibold">Adresse e-mail</label>
        <Input id="owner-email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required disabled={loading || disabled} className="h-12" />
      </div>
      <div className="space-y-2">
        <label htmlFor="owner-password" className="text-sm font-semibold">Mot de passe</label>
        <div className="relative">
          <Input id="owner-password" type={visible ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required disabled={loading || disabled} className="h-12 pr-12" />
          <Button type="button" variant="ghost" size="icon" onClick={() => setVisible((value) => !value)} aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"} title={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"} className="absolute right-1 top-1 size-10 cursor-pointer" aria-pressed={visible}>
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </Button>
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={loading || disabled} className="h-12 w-full cursor-pointer transition-colors duration-200 motion-reduce:transition-none">
        {loading ? <LoaderCircle className="motion-safe:animate-spin" /> : <LogIn />}
        {loading ? "Connexion…" : "Accéder au tableau de bord"}
      </Button>
    </form>
  );
}