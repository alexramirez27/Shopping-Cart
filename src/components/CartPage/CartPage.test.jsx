import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route, Outlet } from "react-router";
import CartPage from "./CartPage.jsx";

function renderCartPage(cart) {
  const numItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const context = {
    cart,
    numItems,
    addToCart: vi.fn(),
    removeFromCart: vi.fn(),
    updateQuantity: vi.fn(),
  };

  render(
    <MemoryRouter>
      <Routes>
        <Route element={<Outlet context={context} />}>
          <Route index element={<CartPage />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

const backpack = {
  productId: 1,
  productName: "Backpack",
  productPrice: 10.5,
  imgSrc: "https://example.com/backpack.png",
  quantity: 2,
};

const shirt = {
  productId: 2,
  productName: "Shirt",
  productPrice: 7.95,
  imgSrc: "https://example.com/shirt.png",
  quantity: 1,
};

describe("CartPage", () => {
  it("shows no subtotal or checkout button when the cart is empty", () => {
    renderCartPage([]);

    expect(screen.queryByRole("heading", { name: /subtotal/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Proceed to Checkout" })).not.toBeInTheDocument();
  });

  it("renders every item in the cart", () => {
    renderCartPage([backpack, shirt]);

    expect(screen.getByRole("heading", { name: "Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Shirt" })).toBeInTheDocument();
  });

  it("shows the item count and total price across all items", () => {
    renderCartPage([backpack, shirt]);

    expect(
      screen.getByRole("heading", { name: "Subtotal (3 items): $28.95" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Proceed to Checkout" })).toBeInTheDocument();
  });

  it("uses the singular 'item' when there is only one", () => {
    renderCartPage([shirt]);

    expect(screen.getByRole("heading", { name: "Subtotal (1 item): $7.95" })).toBeInTheDocument();
  });

  it("always shows the subtotal with two decimals", () => {
    renderCartPage([{ ...shirt, productPrice: 64 }]);

    expect(screen.getByRole("heading", { name: "Subtotal (1 item): $64.00" })).toBeInTheDocument();
  });
});