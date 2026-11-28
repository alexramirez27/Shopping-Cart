import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "./Header.jsx";

describe("Header", () => {
  it("offers to switch to dark mode when in light mode", () => {
    render(<Header themeMode="light" toggleTheme={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument();
  });

  it("offers to switch to light mode when in dark mode", () => {
    render(<Header themeMode="dark" toggleTheme={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });

  it("defaults to light mode when no themeMode is given", () => {
    render(<Header toggleTheme={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument();
  });

  it("calls toggleTheme when the theme button is clicked", async () => {
    const user = userEvent.setup();
    const toggleTheme = vi.fn();
    render(<Header themeMode="light" toggleTheme={toggleTheme} />);

    await user.click(screen.getByRole("button", { name: "Switch to dark mode" }));

    expect(toggleTheme).toHaveBeenCalledTimes(1);
  });
});