import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EmailSignInForm } from "@/components/site/EmailSignInForm";

const { signInWithPassword } = vi.hoisted(() => ({ signInWithPassword: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { signInWithPassword } } }));

describe("Connexion propriétaire par e-mail", () => {
  beforeEach(() => signInWithPassword.mockReset());
  afterEach(cleanup);

  it("authentifie l’adresse propriétaire via Cloud avant d’ouvrir le tableau de bord", async () => {
    signInWithPassword.mockResolvedValue({ error: null });
    const onSignedIn = vi.fn().mockResolvedValue(undefined);
    render(<EmailSignInForm onSignedIn={onSignedIn} />);
    fireEvent.change(screen.getByLabelText("Mot de passe"), { target: { value: "test-only-password" } });
    fireEvent.click(screen.getByRole("button", { name: "Accéder au tableau de bord" }));
    await waitFor(() => expect(onSignedIn).toHaveBeenCalledOnce());
    expect(signInWithPassword).toHaveBeenCalledWith({ email: "abdelimmo@gmail.com", password: "test-only-password" });
  });

  it("n’ouvre pas le tableau de bord si Cloud refuse les identifiants", async () => {
    signInWithPassword.mockResolvedValue({ error: { code: "invalid_credentials" } });
    const onSignedIn = vi.fn().mockResolvedValue(undefined);
    render(<EmailSignInForm onSignedIn={onSignedIn} />);
    fireEvent.change(screen.getByLabelText("Mot de passe"), { target: { value: "incorrect-test-password" } });
    fireEvent.click(screen.getByRole("button", { name: "Accéder au tableau de bord" }));
    await screen.findByRole("alert");
    expect(onSignedIn).not.toHaveBeenCalled();
  });
});