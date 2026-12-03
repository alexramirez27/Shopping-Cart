import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CartItem from "./CartItem.jsx";

function setup(quantity = 2) {
  const user = userEvent.setup();
  const addToCart = vi.fn();
  const removeFromCart = vi.fn();
  const updateQuantity = vi.fn();

  render(
    <CartItem
      id={5}
      productName="Test Backpack"
      productPrice={109.95}
      imgSrc="https://example.com/backpack.png"
      quantityArg={quantity}
      addToCart={addToCart}
      removeFromCart={removeFromCart}
      updateQuantity={updateQuantity}
    />
  );

  return { user, addToCart, removeFromCart, updateQuantity };
}

describe("CartItem", () => {
  it("displays the product name and image", () => {
    setup();

    expect(screen.getByRole("heading", { name: "Test Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Test Backpack" })).toHaveAttribute(
      "src",
      "https://example.com/backpack.png"
    );
  });

  it("displays the product price", () => {
    setup();

    expect(screen.getByRole("heading", { name: "$109.95" })).toBeInTheDocument();
  });

  it("calls removeFromCart with the id when Delete is clicked", async () => {
    const { user, removeFromCart } = setup();

    await user.click(screen.getByRole("button", { name: "Delete" }));

    expect(removeFromCart).toHaveBeenCalledWith(5);
  });

  it("adds one more of the product when + is clicked", async () => {
    const { user, addToCart } = setup(2);

    await user.click(screen.getByRole("button", { name: "Increase quantity" }));

    expect(addToCart).toHaveBeenCalledWith(
      5,
      "Test Backpack",
      109.95,
      "https://example.com/backpack.png",
      1
    );
  });

  it("lowers the quantity by one when - is clicked", async () => {
    const { user, updateQuantity, removeFromCart } = setup(3);

    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));

    expect(updateQuantity).toHaveBeenCalledWith(5, 2);
    expect(removeFromCart).not.toHaveBeenCalled();
  });

  it("removes the item when the trash button is clicked at quantity 1", async () => {
    const { user, removeFromCart, updateQuantity } = setup(1);

    await user.click(screen.getByRole("button", { name: "Remove item" }));

    expect(removeFromCart).toHaveBeenCalledWith(5);
    expect(updateQuantity).not.toHaveBeenCalled();
  });
});