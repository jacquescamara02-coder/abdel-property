import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Eye, EyeOff, LogOut, ShieldAlert, Trash2 } from "lucide-react";
import { AdminPropertyForm } from "@/components/site/AdminPropertyForm";
import { formatPrice, formatSurface } from "@/lib/site";
import { adminPropertiesQuery } from "@/lib/properties.queries";
import { deleteProperty, getMyAdminStatus, setPropertyPublished } from "@/lib/properties.functions";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  loader: async ({ context }) => {
    const isAdmin = await getMyAdminStatus();
    if (isAdmin) await context.queryClient.ensureQueryData(adminPropertiesQuery());
    return { isAdmin };
  },
  head: () => ({
    meta: [
      { title: "Gestion des annonces — ABDEL IMMO" },
      { name: "description", content: "Espace privé de publication et de gestion des annonces ABDEL IMMO." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Gestion des annonces — ABDEL IMMO" },
      { property: "og:description", content: "Espace privé ABDEL IMMO." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { isAdmin } = Route.useLoaderData();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  };

  if (!isAdmin) {
    return (
      <section className="page-width flex min-h-[60vh] items-center justify-center py-16">
        <div className="max-w-md text-center">
          <ShieldAlert className="mx-auto text-primary" size={36} />
          <h1 className="display mt-5 text-3xl">Accès non autorisé</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ce compte ne dispose pas du droit de publication. Utilisez le compte propriétaire autorisé.</p>
          <button onClick={() => void signOut()} className="mt-6 inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold"><LogOut size={16} /> Changer de compte</button>
        </div>
      </section>
    );
  }

  return <AdminWorkspace onSignOut={() => void signOut()} />;
}

function AdminWorkspace({ onSignOut }: { onSignOut: () => void }) {
  const { data: properties } = useSuspenseQuery(adminPropertiesQuery());
  const queryClient = useQueryClient();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const togglePublished = async (id: string, published: boolean) => {
    setBusyId(id);
    setError("");
    try {
      await setPropertyPublished({ data: { id, published } });
      await queryClient.invalidateQueries({ queryKey: ["properties"] });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "La mise à jour a échoué.");
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (id: string, title: string) => {
    if (!window.confirm(`Supprimer définitivement « ${title} » et ses photos ?`)) return;
    setBusyId(id);
    setError("");
    try {
      await deleteProperty({ data: { id } });
      await queryClient.invalidateQueries({ queryKey: ["properties"] });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "La suppression a échoué.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="page-width py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Espace propriétaire</p>
          <h1 className="display mt-2 text-4xl">Gestion des annonces</h1>
          <p className="mt-3 text-sm text-muted-foreground">Publiez un bien une fois : il apparaît dans le catalogue et sa galerie.</p>
        </div>
        <button onClick={onSignOut} className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-muted"><LogOut size={16} /> Se déconnecter</button>
      </div>

      <div className="mt-10 grid items-start gap-8 xl:grid-cols-[1.25fr_1fr]">
        <section className="rounded-xl border bg-card p-6 shadow-sm md:p-8">
          <h2 className="display text-2xl">Nouvelle annonce</h2>
          <p className="mb-7 mt-2 text-sm text-muted-foreground">Renseignez les informations réelles du bien et ajoutez ses photos.</p>
          <AdminPropertyForm />
        </section>

        <section>
          <h2 className="display text-2xl">Vos annonces <span className="text-primary">({properties.length})</span></h2>
          {error && <p role="alert" className="mt-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
          <div className="mt-5 space-y-4">
            {properties.map((property) => (
              <article key={property.id} className="rounded-xl border bg-card p-4">
                <div className="flex gap-4">
                  {property.photos[0] && <img src={property.photos[0]} alt="" className="size-20 shrink-0 rounded-lg object-cover" />}
                  <div className="min-w-0 flex-1">
                    <span className={`inline-flex rounded-full px-2 py-1 text-[11px] font-bold ${property.published ? "bg-pale text-secondary-foreground" : "bg-muted text-muted-foreground"}`}>{property.published ? "En ligne" : "Brouillon"}</span>
                    <h3 className="mt-2 font-semibold leading-snug">{property.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{property.zone} · {formatSurface(property.surfaceValue, property.surfaceUnit)}</p>
                    <p className="mt-2 text-sm font-bold text-primary">{formatPrice(property.price)}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                  <button disabled={busyId === property.id} onClick={() => void togglePublished(property.id, !property.published)} className="inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-xs font-bold transition-colors duration-200 hover:bg-muted disabled:opacity-50">
                    {property.published ? <EyeOff size={15} /> : <Eye size={15} />}
                    {busyId === property.id ? "Mise à jour…" : property.published ? "Retirer du site" : "Publier sur le site"}
                  </button>
                  <button disabled={busyId === property.id} onClick={() => void remove(property.id, property.title)} aria-label={`Supprimer ${property.title}`} className="grid size-10 place-items-center rounded-md border text-destructive transition-colors duration-200 hover:bg-destructive/10 disabled:opacity-50"><Trash2 size={16} /></button>
                </div>
              </article>
            ))}
            {!properties.length && <p className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">Votre première annonce apparaîtra ici.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
