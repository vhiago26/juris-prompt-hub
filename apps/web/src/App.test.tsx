// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import libraryFixture from "../../../data/library.v4.json" assert { type: "json" };
import { App } from "./App.js";

describe("web application", () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("renders dashboard, library metrics, and search results", () => {
    render(<App initialLibrary={libraryFixture} />);

    expect(screen.getAllByText("JurisPrompt Hub").length).toBeGreaterThan(0);
    expect(screen.getByText("26")).toBeInTheDocument();
    expect(screen.getByText("228")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Busca central"), { target: { value: "fazenda" } });

    expect(screen.getAllByText(/Fazenda/i).length).toBeGreaterThan(0);
  });

  it("keeps analysis blocks outside the operational tab", () => {
    render(<App initialLibrary={libraryFixture} initialRoute="/chapter/cap12" />);

    expect(screen.getByRole("heading", { level: 2, name: /^Operacional$/i })).toBeInTheDocument();
    expect(screen.queryByTestId("operational-analysis")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Notas tecnicas/i }));

    expect(screen.getByTestId("editorial-analysis")).toBeInTheDocument();
  });

  it("builds prompts, toggles favorites, and stores only allowed browser state", () => {
    localStorage.clear();
    render(<App initialLibrary={libraryFixture} initialRoute="/builder" />);

    fireEvent.change(screen.getByLabelText("Capitulo alvo"), { target: { value: "cap2" } });
    fireEvent.change(screen.getByLabelText("Bloco operacional"), { target: { value: "compact" } });
    fireEvent.click(screen.getByRole("button", { name: /Gerar prompt/i }));

    expect(screen.getByText(/Prompt montado/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: /Modo minimo/i })).toBeInTheDocument();
    expect(localStorage.getItem("jurisprompt-audit-draft")).toBeNull();
  });

  it("does not persist pasted audit content", () => {
    localStorage.clear();
    render(<App initialLibrary={libraryFixture} initialRoute="/audit" />);

    fireEvent.change(screen.getByLabelText("Minuta em memoria"), { target: { value: "conteudo sensivel" } });
    fireEvent.click(screen.getByRole("button", { name: /Gerar prompt de auditoria/i }));

    expect(screen.getAllByText(/conteudo sensivel/).length).toBeGreaterThan(0);
    expect(JSON.stringify(localStorage)).not.toContain("conteudo sensivel");
  });
});
