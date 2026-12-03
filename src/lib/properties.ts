import type { Database } from "@/integrations/supabase/types";

export type PropertyRow = Database["public"]["Tables"]["properties"]["Row"];

export type Property = {
  id: string;
  title: string;
  category: string;
  status: string;
  zone: string;
  surfaceValue: number;
  surfaceUnit: string;
  rooms: number | null;
  bathrooms: number | null;
  price: number;
  description: string;
  documents: string;
  contactName: string;
  contactPhone: string;
  photos: string[];
  featured: boolean;
  published: boolean;
  createdAt: string;
};

export function toProperty(row: PropertyRow, photoUrls: Map<string, string>): Property {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    status: row.status,
    zone: row.zone,
    surfaceValue: Number(row.surface_value),
    surfaceUnit: row.surface_unit,
    rooms: row.rooms,
    bathrooms: row.bathrooms,
    price: Number(row.price),
    description: row.description,
    documents: row.documents,
    contactName: row.contact_name,
    contactPhone: row.contact_phone,
    photos: row.photo_paths.map((path) => photoUrls.get(path)).filter((url): url is string => Boolean(url)),
    featured: row.featured,
    published: row.published,
    createdAt: row.created_at,
  };
}
