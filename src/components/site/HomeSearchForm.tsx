import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { CATEGORIES, ZONES, categoryLabel } from "@/lib/site";

const inputCls = "mt-1 w-full min-w-0 border-b bg-transparent py-2 text-sm text-foreground outline-hidden focus:border-primary";
type SearchCriteria = { category?: string; zone?: string; maxPrice?: string };

export function HomeSearchForm({ onSearch }: { onSearch: (criteria: SearchCriteria) => void }) {
  const [location, setLocation] = useState("");
  const [sendRequest, setSendRequest] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const knownZone = ZONES.find((zone) => zone.toLocaleLowerCase("fr") === location.trim().toLocaleLowerCase("fr"));
  const customLocation = Boolean(location.trim() && !knownZone);
  const requesting = customLocation || sendRequest;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const category = value("category");
    const budget = value("maxPrice");
    setStatus(null);
    if (!requesting) {
      onSearch({ ...(category ? { category } : {}), ...(knownZone ? { zone: knownZone } : {}), ...(budget ? { maxPrice: budget } : {}) });
      return;
    }
    const firstName = value("firstName");
    const lastName = value("lastName");
    const phone = value("phone");
    if (!firstName || !lastName || !phone) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("appointments").insert({
        first_name: firstName,
        last_name: lastName,
        phone,
        intent: "renseignements",
        commune: knownZone ?? null,
        desired_location: location.trim() || null,
        message: ["Recherche personnalisée depuis l’accueil", `Type de bien : ${category ? categoryLabel(category) : "Tous les types"}`, `Budget maximum : ${budget ? `${budget} FCFA` : "Non précisé"}`, value("details")].filter(Boolean).join("\n"),
      });
      if (error) throw error;
      form.reset();
      setLocation("");
      setSendRequest(false);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="search-panel rounded-xl bg-card p-6" aria-label="Recherche immobilière">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-pale text-primary"><Search size={19} /></span>
          <div><strong className="block font-heading">Que recherchez-vous ?</strong><small className="text-xs text-muted-foreground">Quelques critères, et nous trouvons la suite.</small></div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground"><ShieldCheck size={14} className="text-primary" /> Une recherche en confiance</span>
      </div>
      {status === "success" && <div role="status" className="mb-5 flex items-start gap-2 rounded-md bg-pale p-4 text-sm text-secondary-foreground"><CheckCircle2 size={20} className="shrink-0" /> Votre recherche a bien été transmise à ABDEL IMMO.</div>}
      {status === "error" && <p role="alert" className="mb-5 rounded-md bg-destructive/10 p-4 text-sm text-destructive">Votre recherche n’a pas pu être envoyée. Réessayez ou appelez-nous directement.</p>}
      <fieldset disabled={busy} className="min-w-0 space-y-5">
        <div className="grid items-end gap-4 md:grid-cols-3">
          <label className="min-w-0 text-xs text-muted-foreground">Type de bien
            <select name="category" className={inputCls}><option value="">Tous les types</option>{CATEGORIES.map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
          </label>
          <label className="min-w-0 text-xs text-muted-foreground">Localisation
            <input name="zone" list="home-search-zones" value={location} onChange={(event) => { setLocation(event.target.value); setStatus(null); }} placeholder="Ville, quartier ou localité" maxLength={500} className={inputCls} />
            <datalist id="home-search-zones">{ZONES.map((zone) => <option key={zone} value={zone} />)}</datalist>
          </label>
          <label className="min-w-0 text-xs text-muted-foreground">Budget maximum
            <input name="maxPrice" type="number" min="0" placeholder="Votre budget en FCFA" className={inputCls} />
          </label>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={requesting} disabled={customLocation || busy} onChange={(event) => setSendRequest(event.target.checked)} className="size-4 accent-primary" /> Transmettre ma recherche à l’agence
        </label>
        {requesting && <div className="grid gap-4 border-t pt-5 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-xs text-muted-foreground">Prénom *<input name="firstName" required autoComplete="given-name" maxLength={100} className={inputCls} /></label>
          <label className="text-xs text-muted-foreground">Nom *<input name="lastName" required autoComplete="family-name" maxLength={100} className={inputCls} /></label>
          <label className="text-xs text-muted-foreground">Téléphone *<input name="phone" type="tel" required autoComplete="tel" maxLength={40} className={inputCls} /></label>
          <label className="text-xs text-muted-foreground sm:col-span-2 lg:col-span-3">Précisions sur le lieu souhaité et votre recherche
            <textarea name="details" rows={3} maxLength={3000} placeholder="Secteur, repère, accès souhaité, superficie…" className={inputCls} />
          </label>
        </div>}
        <div className="flex justify-start sm:justify-end">
          <Button type="submit" disabled={busy} className="h-auto min-h-12 whitespace-normal px-6 py-3.5 font-bold transition-transform duration-200 hover:-translate-y-0.5">
            {busy ? <><Loader2 className="animate-spin" /> Envoi en cours…</> : <>{requesting ? "Envoyer ma recherche" : "Rechercher"}<ArrowRight /></>}
          </Button>
        </div>
      </fieldset>
    </form>
  );
}