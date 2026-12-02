import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppointmentForm } from "@/components/site/forms";

const { insertMock } = vi.hoisted(() => ({ insertMock: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: vi.fn(() => ({ insert: insertMock })) },
}));

describe("AppointmentForm", () => {
  beforeEach(() => {
    insertMock.mockReset();
    insertMock.mockResolvedValue({ error: null });
  });

  it("enregistre le lieu libre saisi avec la demande de rendez-vous", async () => {
    render(<AppointmentForm />);
    fireEvent.change(screen.getByLabelText(/Prénom/), { target: { value: "Awa" } });
    fireEvent.change(screen.getByLabelText(/^Nom/), { target: { value: "Traoré" } });
    fireEvent.change(screen.getByLabelText(/Téléphone/), { target: { value: "70000000" } });
    fireEvent.change(screen.getByLabelText(/Lieu souhaité/), { target: { value: "Secteur 15, près de la pharmacie" } });
    fireEvent.change(screen.getByLabelText(/Vous souhaitez/), { target: { value: "visite" } });
    fireEvent.click(screen.getByRole("button", { name: "Demander un rendez-vous" }));

    await waitFor(() => expect(insertMock).toHaveBeenCalledOnce());
    expect(insertMock).toHaveBeenCalledWith(expect.objectContaining({
      first_name: "Awa",
      desired_location: "Secteur 15, près de la pharmacie",
    }));
  });
});
