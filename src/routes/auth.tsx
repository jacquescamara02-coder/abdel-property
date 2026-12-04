import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { EmailSignInForm } from "@/components/site/EmailSignInForm";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Connexion à l’espace propriétaire — ABDEL IMMO" },
      { name: "description", content: "Connexion sécurisée à l’espace privé de publication ABDEL IMMO." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Espace propriétaire — ABDEL IMMO" },
      { property: "og:description", content: "Connexion sécurisée à l’espace privé ABDEL IMMO." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<"google" | "lovable" | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  const signIn = async (provider: "google" | "lovable") => {
    setLoading(provider);
    setError("");
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: window.location.origin,
      ...(provider === "google" ? { extraParams: { prompt: "select_account" } } : {}),
    });
    if (result.error) {
      setError("La connexion n’a pas abouti. Réessayez.");
      setLoading(null);
      return;
    }
    if (!result.redirected) await navigate({ to: "/admin" });
  };

  return (
    <section className="page-width flex min-h-[65vh] items-center justify-center py-16">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Espace privé</p>
        <h1 className="display mt-3 text-3xl">Connexion propriétaire</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Connectez-vous pour ajouter vos biens, leurs photos et les publier dans le catalogue et la galerie.</p>
        <EmailSignInForm disabled={loading !== null} onSignedIn={async () => { await navigate({ to: "/admin", replace: true }); }} />
        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />ou<span className="h-px flex-1 bg-border" /></div>
        <div className="space-y-3">
          <Button type="button" variant="outline" disabled={loading !== null} onClick={() => void signIn("google")} className="h-12 w-full border-[#747775] bg-[#FFFFFF] font-medium text-[#1F1F1F] hover:bg-[#F2F2F2]">
            <GoogleLogo /> {loading === "google" ? "Connexion…" : "Continuer avec Google"}
          </Button>
          <Button type="button" variant="outline" disabled={loading !== null} onClick={() => void signIn("lovable")} className="h-12 w-full">
            <LovableMark className="size-[18px]" /> {loading === "lovable" ? "Connexion…" : "Continuer avec Lovable"}
          </Button>
        </div>
        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      </div>
    </section>
  );
}
