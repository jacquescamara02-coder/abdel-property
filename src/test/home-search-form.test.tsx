import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomeSearchForm } from "@/components/site/HomeSearchForm";

const { insertMock } = vi.hoisted(() => ({ insertMock: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from: vi.fn(() => ({ insert: insertMock })) } }));

describe("HomeSearchForm", () => {
  beforeEach(() => { insertMock.mockReset(); insertMock.mockResolvedValue({ error: null }); });
  afterEach(cleanup);

  it("transmet un lieu absent de la liste avec les détails et le contact", async () => {
    const onSearch = vi.fn();
    render(<HomeSearchForm onSearch={onSearch} />);
    fireEvent.change(screen.getByLabelText("Localisation"), { target: { value: "Loumbila" } });
    fireEvent.change(screen.getByLabelText("Prénom *"), { target: { value: "Awa" } });
    fireEvent.change(screen.getByLabelText("Nom *"), { target: { value: "Traoré" } });
    fireEvent.change(screen.getByLabelText("Téléphone *"), { target: { value: "70000000" } });
    fireEvent.change(screen.getByLabelText("Précisions sur le lieu souhaité et votre recherche"), { target: { value: "Près du barrage, accès goudronné" } });
    fireEvent.change(screen.getByLabelText("Type de bien"), { target: { value: "terrain" } });
    fireEvent.change(screen.getByLabelText("Budget maximum"), { target: { value: "5000000" } });
    fireEvent.click(screen.getByRole("button", { name: "Envoyer ma recherche" }));
    await waitFor(() => expect(insertMock).toHaveBeenCalledOnce());
    expect(insertMock).toHaveBeenCalledWith(expect.objectContaining({ desired_location: "Loumbila", commune: null, phone: "70000000", message: "Recherche personnalisée depuis l’accueil\nType de bien : Terrain\nBudget maximum : 5000000 FCFA\nPrès du barrage, accès goudronné" }));
    expect(onSearch).not.toHaveBeenCalled();
  });

  it("conserve la recherche catalogue pour une localisation proposée", () => {
    const onSearch = vi.fn();
    render(<HomeSearchForm onSearch={onSearch} />);
    fireEvent.change(screen.getByLabelText("Localisation"), { target: { value: "Koubri" } });
    fireEvent.click(screen.getByRole("button", { name: "Rechercher" }));
    expect(onSearch).toHaveBeenCalledWith({ zone: "Koubri" });
    expect(insertMock).not.toHaveBeenCalled();
  });

  it("conserve la saisie et permet de réessayer si l’enregistrement échoue", async () => {
    insertMock.mockResolvedValueOnce({ error: new Error("unavailable") });
    render(<HomeSearchForm onSearch={vi.fn()} />);
    fireEvent.change(screen.getByLabelText("Localisation"), { target: { value: "Loumbila" } });
    fireEvent.change(screen.getByLabelText("Prénom *"), { target: { value: "Awa" } });
    fireEvent.change(screen.getByLabelText("Nom *"), { target: { value: "Traoré" } });
    fireEvent.change(screen.getByLabelText("Téléphone *"), { target: { value: "70000000" } });
    fireEvent.click(screen.getByRole("button", { name: "Envoyer ma recherche" }));
    await screen.findByRole("alert");
    expect(screen.getByLabelText("Localisation")).toHaveValue("Loumbila");
    fireEvent.click(screen.getByRole("button", { name: "Envoyer ma recherche" }));
    await waitFor(() => expect(insertMock).toHaveBeenCalledTimes(2));
  });
});