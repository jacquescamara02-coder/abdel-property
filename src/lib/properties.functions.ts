import { createServerFn } from "@tanstack/react-start";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { toProperty, type PropertyRow } from "./properties";

const PROPERTY_SELECT = "id, title, category, status, zone, surface_value, surface_unit, rooms, bathrooms, price, description, documents, contact_name, contact_phone, photo_paths, featured, published, created_at";

async function signPropertyPhotos(client: SupabaseClient<Database>, rows: PropertyRow[], browserBase?: string) {
  const paths = [...new Set(rows.flatMap((row) => row.photo_paths))];
  const photoUrls = new Map<string, string>();
  if (paths.length) {
    const { data, error } = await client.storage.from("biens").createSignedUrls(paths, 3600);
    if (error) throw new Error(error.message);
    for (const item of data) {
      if (!item.path || !item.signedUrl) continue;
      let url = item.signedUrl;
      if (browserBase) {
        const parsed = new URL(url);
        url = `${browserBase.replace(/\/+$/, "")}${parsed.pathname}${parsed.search}`;
      }
      photoUrls.set(item.path, url);
    }
  }
  return rows.map((row) => toProperty(row, photoUrls));
}

function publicClient(url: string, key: string) {
  return createClient<Database>(url, key, {
    auth: { persistSession: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
}

export async function assertAdmin(supabase: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Accès réservé à l’administrateur");
}

export const getPublishedProperties = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = publicClient(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!);
  const { data, error } = await supabase.from("properties").select(PROPERTY_SELECT).eq("published", true).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return signPropertyPhotos(supabaseAdmin, data, process.env["VITE_SUPABASE_URL"]);
});

export const getPublishedProperty = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data }) => {
    const supabase = publicClient(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!);
    const { data: row, error } = await supabase.from("properties").select(PROPERTY_SELECT).eq("id", data.id).eq("published", true).maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) return null;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [property] = await signPropertyPhotos(supabaseAdmin, [row], process.env["VITE_SUPABASE_URL"]);
    return property ?? null;
  });

export const getMyAdminStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (error) throw new Error(error.message);
    return Boolean(data);
  });

export const getAdminProperties = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase.from("properties").select(PROPERTY_SELECT).order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return signPropertyPhotos(context.supabase, data, process.env["VITE_SUPABASE_URL"]);
  });

const propertyInput = z.object({
  title: z.string().trim().min(3).max(160),
  category: z.enum(["parcelle", "terrain", "villa", "mini-villa", "appartement", "celibatorium", "residence", "local_commercial", "immeuble_pro", "grande_surface", "projet_industriel"]),
  status: z.enum(["loti", "non_loti", "viabilise"]),
  zone: z.string().trim().min(2).max(160),
  surfaceValue: z.number().positive().max(1_000_000_000),
  surfaceUnit: z.enum(["m²", "ha"]),
  rooms: z.number().int().min(0).max(100).optional(),
  bathrooms: z.number().int().min(0).max(100).optional(),
  price: z.number().int().nonnegative().max(1_000_000_000_000),
  description: z.string().trim().min(10).max(5000),
  documents: z.string().trim().max(2000),
  contactName: z.string().trim().min(2).max(120),
  contactPhone: z.string().trim().min(4).max(30).regex(/^[0-9+ ()-]+$/),
  photoPaths: z.array(z.string().max(500)).min(1).max(12),
  featured: z.boolean(),
  published: z.boolean(),
});

export const createProperty = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => propertyInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    if (!data.photoPaths.every((path) => path.startsWith(`${context.userId}/`))) throw new Error("Photos non autorisées");
    const { data: row, error } = await context.supabase.from("properties").insert({
      title: data.title,
      category: data.category,
      status: data.status,
      zone: data.zone,
      surface_value: data.surfaceValue,
      surface_unit: data.surfaceUnit,
      rooms: data.rooms ?? null,
      bathrooms: data.bathrooms ?? null,
      price: data.price,
      description: data.description,
      documents: data.documents,
      contact_name: data.contactName,
      contact_phone: data.contactPhone,
      photo_paths: data.photoPaths,
      featured: data.featured,
      published: data.published,
    }).select("id").single();
    if (error) throw new Error(error.message);
    return { id: row.id };
  });

export const deleteProperty = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: row, error: readError } = await context.supabase.from("properties").select("photo_paths").eq("id", data.id).single();
    if (readError) throw new Error(readError.message);
    const { error: deleteError } = await context.supabase.from("properties").delete().eq("id", data.id);
    if (deleteError) throw new Error(deleteError.message);
    if (row.photo_paths.length) {
      const { error: storageError } = await context.supabase.storage.from("biens").remove(row.photo_paths);
      if (storageError) throw new Error(storageError.message);
    }
    return { success: true };
  });

export const setPropertyPublished = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid(), published: z.boolean() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("properties").update({ published: data.published }).eq("id", data.id);
    if (error) throw new Error(error.message);
    return { success: true };
  });
