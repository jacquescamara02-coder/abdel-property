import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, AlertCircle, Loader2, ImagePlus, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CATEGORIES, ZONES } from "@/lib/site";
import { createPhotoUploadSlots } from "@/lib/uploads.functions";

const fieldCls = "mt-1.5 w-full rounded-md border border-input bg-card px-3.5 py-3 text-sm outline-hidden transition-colors duration-200 focus:border-primary focus:ring-3 focus:ring-primary/15";

export function Field({ label, name, required, type = "text", placeholder }: { label: string; name: string; required?: boolean; type?: string; placeholder?: string }) {
  return (
    <label className="block text-xs font-semibold">
      {label} {required && <b className="text-primary">*</b>}
      <input name={name} type={type} required={required} placeholder={placeholder} className={fieldCls} />
    </label>
  );
}
export function Select({ label, name, required, options, placeholder = "Choisir une option" }: { label: string; name: string; required?: boolean; options: [string, string][]; placeholder?: string }) {
  return (
    <label className="block text-xs font-semibold">
      {label} {required && <b className="text-primary">*</b>}
      <select name={name} required={required} defaultValue="" className={fieldCls}>
        <option value="">{placeholder}</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}
export function Area({ label, name, required }: { label: string; name: string; required?: boolean }) {
  return (
    <label className="block text-xs font-semibold">
      {label} {required && <b className="text-primary">*</b>}
      <textarea name={name} required={required} rows={5} className={fieldCls} />
    </label>
  );
}
export const zoneOptions: [string, string][] = ZONES.map((z) => [z, z]);
export const catOptions = CATEGORIES;

export function Notice({ kind = "success", children }: { kind?: "success" | "error"; children: ReactNode }) {
  return (
    <div role="status" className={`mb-5 flex items-start gap-2 rounded-md p-4 text-sm ${kind === "success" ? "bg-pale text-secondary-foreground" : "bg-destructive/10 text-destructive"}`}>
      {kind === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />} {children}
    </div>
  );
}

export function Submit({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60">
      {busy && <Loader2 size={17} className="animate-spin" />} {busy ? "Envoi en cours…" : children}
    </button>
  );
}

const v = (f: FormData, k: string) => String(f.get(k) ?? "").trim() || null;

function useForm(run: (f: FormData) => Promise<void>) {
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setErr(""); setOk(false);
    try { await run(new FormData(form)); setOk(true); form.reset(); }
    catch { setErr("Votre demande n’a pas pu être envoyée. Réessayez ou appelez-nous directement."); }
    finally { setBusy(false); }
  };
  return { busy, ok, err, onSubmit };
}

export function AppointmentForm({ listingRef }: { listingRef?: string }) {
  const f = useForm(async (d) => {
    const { error } = await supabase.from("appointments").insert({
      first_name: v(d, "firstName")!, last_name: v(d, "lastName")!, phone: v(d, "phone")!, email: v(d, "email"),
      commune: v(d, "commune"), desired_location: v(d, "desiredLocation"), intent: v(d, "intent")!, listing_ref: v(d, "listingId"), preferred_date: v(d, "date"), time_slot: v(d, "timeSlot"), message: v(d, "message"),
    });
    if (error) throw error;
  });
  return (
    <form onSubmit={f.onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        {f.ok && <Notice>Votre demande de rendez-vous a bien été envoyée. Nous vous appelons au +226 73 77 23 44 pour confirmer.</Notice>}
        {f.err && <Notice kind="error">{f.err}</Notice>}
      </div>
      <Field label="Prénom" name="firstName" required />
      <Field label="Nom" name="lastName" required />
      <Field label="Téléphone" name="phone" type="tel" required />
      <Field label="Email (optionnel)" name="email" type="email" />
      <Select label="Votre commune" name="commune" options={zoneOptions} />
      <Field label="Lieu souhaité (quartier, secteur ou localité)" name="desiredLocation" placeholder="Ex. : Ouaga 2000, secteur 15" />
      <Select label="Vous souhaitez" name="intent" required options={[["visite", "Visiter un bien"], ["renseignements", "Obtenir des renseignements"], ["vendre", "Vendre mon bien"], ["grand_projet", "Projet de grande superficie"]]} />
      <label className="block text-xs font-semibold">Référence du bien (optionnel)
        <input name="listingId" defaultValue={listingRef} className={fieldCls} />
      </label>
      <Field label="Date souhaitée" name="date" type="date" />
      <Select label="Créneau" name="timeSlot" options={[["matin", "Matin"], ["apres-midi", "Après-midi"]]} />
      <div className="sm:col-span-2"><Area label="Votre message (optionnel)" name="message" /></div>
      <div className="sm:col-span-2"><Submit busy={f.busy}>Demander un rendez-vous</Submit></div>
    </form>
  );
}

export function SubmissionForm() {
  const [files, setFiles] = useState<File[]>([]);
  const f = useForm(async (d) => {
    const paths: string[] = [];
    const picked = files.slice(0, 6);
    if (picked.length) {
      const exts = picked.map((x) => ({ ext: (x.type.split("/")[1] === "jpeg" ? "jpg" : x.type.split("/")[1]) as "jpg" | "png" | "webp" }));
      const slots = await createPhotoUploadSlots({ data: { files: exts } });
      for (const [i, file] of picked.entries()) {
        const slot = slots[i];
        if (!slot) throw new Error("missing slot");
        const { error } = await supabase.storage.from("annonces").uploadToSignedUrl(slot.path, slot.token, file);
        if (error) throw error;
        paths.push(slot.path);
      }
    }
    const { error } = await supabase.from("submissions").insert({
      first_name: v(d, "firstName")!, last_name: v(d, "lastName")!, phone: v(d, "phone")!, email: v(d, "email"),
      commune: v(d, "commune")!, category: v(d, "category")!, intent: v(d, "intent")!, surface: v(d, "surface"), price: v(d, "price"),
      description: v(d, "description")!, photo_paths: paths,
    });
    if (error) throw error;
    setFiles([]);
  });
  return (
    <form onSubmit={f.onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        {f.ok && <Notice>Merci ! Votre annonce a bien été transmise. Notre équipe vous répond sous 48 heures ouvrées.</Notice>}
        {f.err && <Notice kind="error">{f.err}</Notice>}
      </div>
      <Field label="Prénom" name="firstName" required />
      <Field label="Nom" name="lastName" required />
      <Field label="Téléphone" name="phone" type="tel" required />
      <Field label="Email (optionnel)" name="email" type="email" />
      <Select label="Votre commune" name="commune" required options={zoneOptions} />
      <Select label="Type de bien" name="category" required options={catOptions} />
      <Select label="Vous souhaitez" name="intent" required options={[["vendre", "Vendre"], ["louer", "Louer"]]} />
      <Field label="Superficie" name="surface" />
      <div className="sm:col-span-2"><Field label="Prix souhaité" name="price" /></div>
      <div className="sm:col-span-2"><Area label="Description du bien" name="description" required /></div>
      <label className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-input p-4 text-sm transition-colors duration-200 hover:border-primary sm:col-span-2">
        <ImagePlus className="text-primary" />
        <span><b className="block">Ajouter des photos</b><small className="text-muted-foreground">JPEG, PNG ou WebP · 10 Mo maximum par image · {files.length ? `${files.length} / ` : ""}6 photos</small></span>
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only"
          onChange={(e) => setFiles(Array.from(e.target.files ?? []).filter((x) => x.size <= 10 * 1024 * 1024).slice(0, 6))} />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Submit busy={f.busy}>Soumettre mon annonce</Submit>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><Lock size={13} /> Vos informations restent confidentielles.</span>
      </div>
    </form>
  );
}

export function InquiryForm() {
  const f = useForm(async (d) => {
    const { error } = await supabase.from("inquiries").insert({
      first_name: v(d, "firstName")!, last_name: v(d, "lastName")!, phone: v(d, "phone")!, email: v(d, "email"),
      project_type: v(d, "projectType")!, surface: v(d, "surface"), commune: v(d, "commune"), message: v(d, "message")!,
    });
    if (error) throw error;
  });
  return (
    <form onSubmit={f.onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        {f.ok && <Notice>Votre demande d’étude a bien été envoyée. Notre équipe vous recontacte rapidement.</Notice>}
        {f.err && <Notice kind="error">{f.err}</Notice>}
      </div>
      <Field label="Prénom" name="firstName" required />
      <Field label="Nom" name="lastName" required />
      <Field label="Téléphone" name="phone" type="tel" required />
      <Field label="Email" name="email" type="email" />
      <Select label="Type de projet" name="projectType" required options={[["ecole", "École"], ["ferme", "Ferme"], ["ong", "ONG ou fondation"], ["orphelinat", "Orphelinat"], ["usine", "Usine"], ["entreprise", "Entreprise"], ["autre", "Autre"]]} />
      <Field label="Superficie souhaitée" name="surface" />
      <div className="sm:col-span-2"><Select label="Votre commune" name="commune" options={zoneOptions} /></div>
      <div className="sm:col-span-2"><Area label="Votre message" name="message" required /></div>
      <div className="sm:col-span-2"><Submit busy={f.busy}>Demander une étude</Submit></div>
    </form>
  );
}
