import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Nav from "./Nav.jsx";

function renderNav(props) {
  render(
    <MemoryRouter>
      <Nav {...props} />
    </MemoryRouter>
  );
}

describe("Nav", () => {
  it("links to the home, shop and cart pages", () => {
    renderNav();

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/home");
    expect(screen.getByRole("link", { name: "Shop" })).toHaveAttribute("href", "/shop");
    expect(screen.getByRole("link", { name: /cart/i })).toHaveAttribute("href", "/cart");
  });

  it("shows the number of items in the cart", () => {
    renderNav({ numItems: 3 });

    expect(screen.getByRole("link", { name: /cart/i })).toHaveTextContent("3");
  });

  it("shows 0 when no numItems is given", () => {
    renderNav();

    expect(screen.getByRole("link", { name: /cart/i })).toHaveTextContent("0");
  });
});