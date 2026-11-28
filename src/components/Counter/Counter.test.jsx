import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter.jsx";

describe("Counter", () => {
  it("displays the quantity", () => {
    render(<Counter quantity={3} decrement={vi.fn()} increment={vi.fn()} />);

    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("calls increment when + is clicked", async () => {
    const user = userEvent.setup();
    const increment = vi.fn();
    render(<Counter quantity={3} decrement={vi.fn()} increment={increment} />);

    await user.click(screen.getByRole("button", { name: "Increase quantity" }));

    expect(increment).toHaveBeenCalledTimes(1);
  });

  it("calls decrement when - is clicked", async () => {
    const user = userEvent.setup();
    const decrement = vi.fn();
    render(<Counter quantity={3} decrement={decrement} increment={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));

    expect(decrement).toHaveBeenCalledTimes(1);
  });

  it("shows a remove button instead of - when deletable and quantity is 1", () => {
    render(<Counter quantity={1} decrement={vi.fn()} increment={vi.fn()} deletable />);

    expect(screen.getByRole("button", { name: "Remove item" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Decrease quantity" })).not.toBeInTheDocument();
  });

  it("shows - when deletable but quantity is above 1", () => {
    render(<Counter quantity={2} decrement={vi.fn()} increment={vi.fn()} deletable />);

    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove item" })).not.toBeInTheDocument();
  });

  it("shows - when quantity is 1 but not deletable", () => {
    render(<Counter quantity={1} decrement={vi.fn()} increment={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove item" })).not.toBeInTheDocument();
  });

  it("calls decrement when the trash button is clicked", async () => {
    const user = userEvent.setup();
    const decrement = vi.fn();
    render(<Counter quantity={1} decrement={decrement} increment={vi.fn()} deletable />);

    await user.click(screen.getByRole("button", { name: "Remove item" }));

    expect(decrement).toHaveBeenCalledTimes(1);
  });
});
