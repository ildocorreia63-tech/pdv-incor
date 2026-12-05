import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Auth from "./Auth";

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({ user: null, loading: false }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: {} } }));
vi.mock("@/components/Seo", () => ({ Seo: () => null }));

describe("Public plans access from login", () => {
  it("lets a signed-out visitor navigate to /planos", () => {
    render(
      <MemoryRouter initialEntries={["/auth"]}>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/planos" element={<h1>Planos públicos</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("link"));

    expect(screen.getByRole("heading", { name: "Planos públicos" })).toBeInTheDocument();
  });
});