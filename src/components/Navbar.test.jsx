import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../store/slices/cartSlice";
import bookingsReducer from "../store/slices/bookingsSlice";
import { AppProvider } from "../context/AppContext";
import Navbar from "./Navbar";

function renderNavbar() {
  const store = configureStore({
    reducer: { cart: cartReducer, bookings: bookingsReducer },
  });
  return render(
    <Provider store={store}>
      <AppProvider>
        <MemoryRouter>
          <Navbar />
        </MemoryRouter>
      </AppProvider>
    </Provider>
  );
}

describe("TripNest Navbar", () => {
  it("shows the brand and main navigation links", () => {
    renderNavbar();

    expect(screen.getByText(/TripNest/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Stays" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Destinations" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Packages" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Trip Planner" })).toBeInTheDocument();
  });

  it("shows Login and Sign up when no user is signed in", () => {
    renderNavbar();

    expect(screen.getByRole("link", { name: "Login" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign up" })).toBeInTheDocument();
  });

  it("shows the signed-in user's name and Logout button", () => {
    localStorage.setItem(
      "tripnest_current_user",
      JSON.stringify({ name: "Test Traveller", email: "test@example.com" })
    );
    renderNavbar();

    expect(screen.getByText("Hi, Test Traveller")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Logout" })).toBeInTheDocument();
  });

  it("toggles the application theme", () => {
    renderNavbar();

    fireEvent.click(screen.getByRole("button", { name: "Toggle theme" }));

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem("tripnest_theme")).toBe("dark");
  });
});
