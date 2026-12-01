import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Visitors cannot write to storage directly; the server hands out one-time upload slots
// with server-chosen paths, so nobody can overwrite or target other files.
export const createPhotoUploadSlots = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ files: z.array(z.object({ ext: z.enum(["jpg", "jpeg", "png", "webp"]) })).min(1).max(6) }).parse(d),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const slots: { path: string; token: string }[] = [];
    for (const f of data.files) {
      const path = `${crypto.randomUUID()}.${f.ext}`;
      const { data: s, error } = await supabaseAdmin.storage.from("annonces").createSignedUploadUrl(path);
      if (error || !s) { console.error(error); throw new Error("upload slot failed"); }
      slots.push({ path: s.path, token: s.token });
    }
    return slots;
  });
