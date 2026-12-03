import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SocialLinks } from "@/components/site/Layout";
import { FACEBOOK, INSTAGRAM } from "@/lib/site";

describe("Liens réseaux sociaux du pied de page", () => {
  afterEach(cleanup);

  it("pointe vers la page Facebook et le profil Instagram d’ABDEL IMMO", () => {
    render(<SocialLinks />);

    const fb = screen.getByRole("link", { name: "ABDEL IMMO sur Facebook" });
    const ig = screen.getByRole("link", { name: "ABDEL IMMO sur Instagram" });

    expect(fb).toHaveAttribute("href", "https://www.facebook.com/abdelimmoburkina");
    expect(ig).toHaveAttribute("href", "https://www.instagram.com/tassembedo215");
    expect(fb).toHaveAttribute("target", "_blank");
    expect(ig).toHaveAttribute("target", "_blank");
    expect(fb).toHaveAttribute("rel", "noopener noreferrer");
    expect(ig).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("n’utilise aucune adresse générique", () => {
    expect(FACEBOOK).toBe("https://www.facebook.com/abdelimmoburkina");
    expect(INSTAGRAM).toBe("https://www.instagram.com/tassembedo215");
  });
});
