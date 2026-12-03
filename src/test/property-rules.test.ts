import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { assertAdmin } from "@/lib/properties.functions";
import { albumFor } from "@/components/site/PhotoGallery";
import type { Property } from "@/lib/properties";

function property(category: string): Property {
  return {
    id: "d7cc15f6-0f22-4b69-9f50-a2e21b50af75",
    title: "Bien test",
    category,
    status: "loti",
    zone: "Loumbila",
    surfaceValue: 450,
    surfaceUnit: "m²",
    rooms: null,
    bathrooms: null,
    price: 2_750_000,
    description: "Description suffisamment détaillée",
    documents: "Titre foncier",
    contactName: "ABDEL IMMO",
    contactPhone: "73772344",
    photos: [],
    featured: false,
    published: true,
    createdAt: "2026-12-03T17:00:00Z",
  };
}

describe("Permissions de publication", () => {
  it("refuse un compte sans rôle administrateur", async () => {
    const rpc = vi.fn().mockResolvedValue({ data: false, error: null });
    const client = { rpc } as unknown as SupabaseClient<Database>;

    await expect(assertAdmin(client, "24913926-62d2-4be7-b28e-f012dbf01c15")).rejects.toThrow("Accès réservé à l’administrateur");
    expect(rpc).toHaveBeenCalledWith("has_role", { _user_id: "24913926-62d2-4be7-b28e-f012dbf01c15", _role: "admin" });
  });

  it("accepte un compte reconnu administrateur par le serveur", async () => {
    const client = { rpc: vi.fn().mockResolvedValue({ data: true, error: null }) } as unknown as SupabaseClient<Database>;

    await expect(assertAdmin(client, "24913926-62d2-4be7-b28e-f012dbf01c15")).resolves.toBeUndefined();
  });
});

describe("Classement des photos de biens", () => {
  it.each([
    ["parcelle", "parcelle"],
    ["terrain", "terrain"],
    ["grande_surface", "grande_surface"],
    ["villa", "construit"],
    ["local_commercial", "professionnel"],
  ])("classe %s dans l’album %s", (category, album) => {
    expect(albumFor(property(category))).toBe(album);
  });
});
