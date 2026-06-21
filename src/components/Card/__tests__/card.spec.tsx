import React from "react";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithTheme } from "../../../utils/test";

import Card from "../";

beforeAll(() => {
  jest.useFakeTimers("modern");
  jest.setSystemTime(new Date(1633489186687)); // October 5, 2021
});

afterAll(() => {
  jest.useRealTimers();
});

describe("<Card />", () => {
  it("renders the card container", () => {
    renderWithTheme(<Card />);
    expect(screen.getByTestId("card-view")).toBeInTheDocument();
  });

  it("shows zero monthly amount on initial render", () => {
    renderWithTheme(<Card />);
    expect(screen.getByTestId("monthly-amount-text")).toHaveTextContent("$0");
  });

  it("recalculates monthly amount when total amount is entered", () => {
    renderWithTheme(<Card />);
    userEvent.clear(screen.getByRole("textbox"));
    // react-currency-input treats digits as cents: 120000 → $1,200.00 → value 1200
    userEvent.type(screen.getByRole("textbox"), "120000");
    // reachDate starts at 1: 1200 / 1 = 1200
    expect(screen.getByTestId("monthly-amount-text")).toHaveTextContent(
      "$1,200"
    );
  });

  it("removes trailing .00 for whole-number monthly amounts", () => {
    renderWithTheme(<Card />);
    userEvent.clear(screen.getByRole("textbox"));
    userEvent.type(screen.getByRole("textbox"), "120000");
    expect(screen.getByTestId("monthly-amount-text")).not.toHaveTextContent(
      "$1,200.00"
    );
    expect(screen.getByTestId("monthly-amount-text")).toHaveTextContent(
      "$1,200"
    );
  });

  it("preserves decimal places for non-whole-number monthly amounts", () => {
    renderWithTheme(<Card />);
    userEvent.clear(screen.getByRole("textbox"));
    // 100001 → value 1000.01; 1000.01 / 1 = 1000.01
    userEvent.type(screen.getByRole("textbox"), "100001");
    expect(screen.getByTestId("monthly-amount-text")).toHaveTextContent(
      "$1,000.01"
    );
  });

  it("recalculates monthly amount when reach date is incremented", () => {
    renderWithTheme(<Card />);
    userEvent.clear(screen.getByRole("textbox"));
    userEvent.type(screen.getByRole("textbox"), "120000");
    // Click next twice: reachDate 1 → 2 → 3
    userEvent.click(screen.getByRole("button", { name: "arrow-right.svg" }));
    userEvent.click(screen.getByRole("button", { name: "arrow-right.svg" }));
    // 1200 / 3 = 400
    expect(screen.getByTestId("monthly-amount-text")).toHaveTextContent("$400");
  });

  it("recalculates monthly amount when reach date is decremented", () => {
    renderWithTheme(<Card />);
    userEvent.clear(screen.getByRole("textbox"));
    userEvent.type(screen.getByRole("textbox"), "120000");
    // Advance to reachDate 3, then back to 2
    userEvent.click(screen.getByRole("button", { name: "arrow-right.svg" }));
    userEvent.click(screen.getByRole("button", { name: "arrow-right.svg" }));
    userEvent.click(screen.getByRole("button", { name: "arrow-left.svg" }));
    // 1200 / 2 = 600
    expect(screen.getByTestId("monthly-amount-text")).toHaveTextContent("$600");
  });

  it("renders the confirm button", () => {
    renderWithTheme(<Card />);
    expect(
      screen.getByRole("button", { name: /confirm/i })
    ).toBeInTheDocument();
  });

  it("formats large monthly amounts with comma separators", () => {
    renderWithTheme(<Card />);
    userEvent.clear(screen.getByRole("textbox"));
    // 300000000 → value 3000000; 3000000 / 1 = 3,000,000
    userEvent.type(screen.getByRole("textbox"), "300000000");
    expect(screen.getByTestId("monthly-amount-text")).toHaveTextContent(
      "$3,000,000"
    );
  });
});
