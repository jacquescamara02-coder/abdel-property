import { useRef, useState, type FormEvent } from "react";
import { Camera, LoaderCircle, Send } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { CATEGORIES, PHONE, ZONES } from "@/lib/site";
import { createProperty } from "@/lib/properties.functions";
import { supabase } from "@/integrations/supabase/client";

const initialForm = {
  title: "",
  category: "parcelle",
  status: "loti",
  zone: "",
  surfaceValue: "",
  surfaceUnit: "m²",
  rooms: "",
  bathrooms: "",
  price: "",
  description: "",
  documents: "",
  contactName: "ABDEL IMMO",
  contactPhone: PHONE,
  featured: false,
  published: true,
};

const inputCls = "mt-1.5 w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm outline-none transition-colors duration-200 focus:border-primary";
const labelCls = "block text-xs font-semibold";

export function AdminPropertyForm() {
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const queryClient = useQueryClient();

  const set = <K extends keyof typeof initialForm>(key: K, value: (typeof initialForm)[K]) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!files.length) {
      setError("Ajoutez au moins une photo du bien.");
      return;
    }
    if (files.some((file) => file.size > 8 * 1024 * 1024)) {
      setError("Chaque photo doit peser moins de 8 Mo.");
      return;
    }
    setBusy(true);
    const uploadedPaths: string[] = [];
    try {
      setProgress("Envoi sécurisé des photos…");
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user) throw new Error("Votre session a expiré. Reconnectez-vous.");
      for (const file of files) {
        const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
        const path = `${userData.user.id}/${crypto.randomUUID()}.${extension}`;
        const { error: uploadError } = await supabase.storage.from("biens").upload(path, file, { upsert: false, contentType: file.type });
        if (uploadError) throw new Error(uploadError.message);
        uploadedPaths.push(path);
      }

      setProgress(form.published ? "Publication de l’annonce…" : "Enregistrement du brouillon…");
      await createProperty({ data: {
        title: form.title,
        category: form.category as "parcelle",
        status: form.status as "loti",
        zone: form.zone,
        surfaceValue: Number(form.surfaceValue),
        surfaceUnit: form.surfaceUnit as "m²",
        ...(form.rooms ? { rooms: Number(form.rooms) } : {}),
        ...(form.bathrooms ? { bathrooms: Number(form.bathrooms) } : {}),
        price: Number(form.price),
        description: form.description,
        documents: form.documents,
        contactName: form.contactName,
        contactPhone: form.contactPhone,
        photoPaths: uploadedPaths,
        featured: form.featured,
        published: form.published,
      } });
      await queryClient.invalidateQueries({ queryKey: ["properties"] });
      setForm(initialForm);
      setFiles([]);
      formRef.current?.reset();
      setSuccess(form.published ? "Annonce publiée dans le catalogue et la galerie." : "Brouillon enregistré.");
    } catch (caught) {
      if (uploadedPaths.length) await supabase.storage.from("biens").remove(uploadedPaths);
      setError(caught instanceof Error ? caught.message : "L’annonce n’a pas pu être enregistrée.");
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  return (
    <form ref={formRef} onSubmit={(event) => void submit(event)} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={`${labelCls} sm:col-span-2`}>Titre de l’annonce
          <input required minLength={3} maxLength={160} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Parcelle viabilisée à Ouaga 2000" className={inputCls} />
        </label>
        <label className={labelCls}>Type de bien
          <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>{CATEGORIES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
        </label>
        <label className={labelCls}>Statut du terrain
          <select value={form.status} onChange={(e) => set("status", e.target.value)} className={inputCls}><option value="loti">Loti</option><option value="non_loti">Non loti</option><option value="viabilise">Viabilisé</option></select>
        </label>
        <label className={labelCls}>Localisation
          <input required list="admin-zones" maxLength={160} value={form.zone} onChange={(e) => set("zone", e.target.value)} placeholder="Quartier, secteur ou localité" className={inputCls} />
          <datalist id="admin-zones">{ZONES.map((zone) => <option key={zone} value={zone} />)}</datalist>
        </label>
        <label className={labelCls}>Prix (FCFA)
          <input required type="number" min="0" step="1" value={form.price} onChange={(e) => set("price", e.target.value)} placeholder="2500000" className={inputCls} />
        </label>
        <label className={labelCls}>Superficie
          <input required type="number" min="0.01" step="any" value={form.surfaceValue} onChange={(e) => set("surfaceValue", e.target.value)} placeholder="300" className={inputCls} />
        </label>
        <label className={labelCls}>Unité
          <select value={form.surfaceUnit} onChange={(e) => set("surfaceUnit", e.target.value)} className={inputCls}><option value="m²">m²</option><option value="ha">ha</option></select>
        </label>
        <label className={labelCls}>Pièces (facultatif)
          <input type="number" min="0" max="100" value={form.rooms} onChange={(e) => set("rooms", e.target.value)} className={inputCls} />
        </label>
        <label className={labelCls}>Salles d’eau (facultatif)
          <input type="number" min="0" max="100" value={form.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} className={inputCls} />
        </label>
      </div>

      <label className={labelCls}>Description du bien
        <textarea required minLength={10} maxLength={5000} rows={4} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Situation, accès, environnement et caractéristiques du bien…" className={inputCls} />
      </label>
      <label className={labelCls}>Documents disponibles
        <textarea maxLength={2000} rows={3} value={form.documents} onChange={(e) => set("documents", e.target.value)} placeholder="Titre foncier, arrêté de lotissement, attestation…" className={inputCls} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelCls}>Nom du contact
          <input required maxLength={120} value={form.contactName} onChange={(e) => set("contactName", e.target.value)} className={inputCls} />
        </label>
        <label className={labelCls}>Téléphone / WhatsApp
          <input required minLength={4} maxLength={30} value={form.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} className={inputCls} />
        </label>
      </div>

      <label className="block cursor-pointer rounded-lg border border-dashed bg-muted p-5 text-sm font-semibold">
        <span className="flex items-center gap-2"><Camera size={18} className="text-primary" /> Photos du bien</span>
        <input required type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => setFiles([...(e.target.files ?? [])].slice(0, 12))} className="sr-only" />
        <span className="mt-3 inline-flex rounded-md bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground">Choisir les photos</span>
        <small className="mt-2 block font-normal text-muted-foreground">JPG, PNG ou WebP. 12 photos maximum, 8 Mo chacune. {files.length ? `${files.length} photo${files.length > 1 ? "s" : ""} sélectionnée${files.length > 1 ? "s" : ""}.` : ""}</small>
      </label>

      <div className="flex flex-wrap gap-5">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="size-4 accent-primary" /> Mettre à la une</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} className="size-4 accent-primary" /> Publier immédiatement</label>
      </div>

      {error && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
      {success && <p role="status" className="rounded-md bg-pale p-3 text-sm font-semibold text-secondary-foreground">{success}</p>}
      <button disabled={busy} type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60">
        {busy ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={17} />} {busy ? progress : form.published ? "Publier l’annonce" : "Enregistrer le brouillon"}
      </button>
    </form>
  );
}
