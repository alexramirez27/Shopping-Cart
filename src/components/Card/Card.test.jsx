import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Card from "./Card.jsx";

const product = {
  title: "Test Backpack",
  price: 109.95,
  image: "https://example.com/backpack.png",
};

function mockFetchSuccess() {
  vi.spyOn(globalThis, "fetch").mockResolvedValue({
    ok: true,
    json: async () => product,
  });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Card", () => {
  it("shows a loading message before the product arrives", async () => {
    mockFetchSuccess();
    render(<Card id={1} addToCart={vi.fn()} numItems={0} />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    await screen.findByRole("heading", { name: "Test Backpack" });
  });

  it("fetches the product by id and displays it", async () => {
    mockFetchSuccess();
    render(<Card id={1} addToCart={vi.fn()} numItems={0} />);

    expect(await screen.findByRole("heading", { name: "Test Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Test Backpack" })).toHaveAttribute("src", product.image);
    expect(fetch).toHaveBeenCalledWith("https://fakestoreapi.com/products/1");
  });

  it("displays the product price", async () => {
    mockFetchSuccess();
    render(<Card id={1} addToCart={vi.fn()} numItems={0} />);

    expect(await screen.findByRole("heading", { name: "$109.95" })).toBeInTheDocument();
  });

  it("shows an error message when the response is not ok", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: false });
    render(<Card id={1} addToCart={vi.fn()} numItems={0} />);

    expect(await screen.findByText("A network error was encountered")).toBeInTheDocument();
  });

  it("shows an error message when the request fails", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Network down"));
    render(<Card id={1} addToCart={vi.fn()} numItems={0} />);

    expect(await screen.findByText("A network error was encountered")).toBeInTheDocument();
  });

  it("adds the chosen quantity to the cart and resets the counter", async () => {
    mockFetchSuccess();
    const user = userEvent.setup();
    const addToCart = vi.fn();
    render(<Card id={1} addToCart={addToCart} numItems={0} />);

    await screen.findByRole("heading", { name: "Test Backpack" });
    const increase = screen.getByRole("button", { name: "Increase quantity" });
    await user.click(increase);
    await user.click(increase);
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));

    expect(addToCart).toHaveBeenCalledWith(1, "Test Backpack", 109.95, product.image, 3);
    expect(screen.getByRole("textbox", { name: "Quantity" })).toHaveValue("1");
  });

  it("does not let the quantity go below 1", async () => {
    mockFetchSuccess();
    const user = userEvent.setup();
    render(<Card id={1} addToCart={vi.fn()} numItems={0} />);

    await screen.findByRole("heading", { name: "Test Backpack" });
    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));

    expect(screen.getByRole("textbox", { name: "Quantity" })).toHaveValue("1");
  });

  it("clamps a typed quantity to the space left in the cart", async () => {
    mockFetchSuccess();
    const user = userEvent.setup();
    render(<Card id={1} addToCart={vi.fn()} numItems={1} />);

    await screen.findByRole("heading", { name: "Test Backpack" });
    const input = screen.getByRole("textbox", { name: "Quantity" });
    await user.clear(input);
    await user.type(input, "1082");
    await user.tab();

    expect(input).toHaveValue("98");
  });

  it("never adds more than the space left in the cart", async () => {
    mockFetchSuccess();
    const user = userEvent.setup();
    const addToCart = vi.fn();
    render(<Card id={1} addToCart={addToCart} numItems={97} />);

    await screen.findByRole("heading", { name: "Test Backpack" });
    const increase = screen.getByRole("button", { name: "Increase quantity" });
    for (let i = 0; i < 4; i++) {
      await user.click(increase);
    }
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));

    expect(addToCart).toHaveBeenCalledWith(1, "Test Backpack", 109.95, product.image, 2);
  });

  it("disables adding when the cart is full", async () => {
    mockFetchSuccess();
    render(<Card id={1} addToCart={vi.fn()} numItems={99} />);

    await screen.findByRole("heading", { name: "Test Backpack" });

    expect(screen.getByRole("button", { name: "Cart is Full" })).toBeDisabled();
    expect(screen.getByRole("textbox", { name: "Quantity" })).toBeDisabled();
  });
});