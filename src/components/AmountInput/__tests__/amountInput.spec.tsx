import React from "react";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../utils/test";
import userEvent from "@testing-library/user-event";

import AmountInput from "../";

const props = {
  amount: 25000,
  onChange: jest.fn(),
};

describe("<AmountInput />", () => {
  it("must render correctly", () => {
    renderWithTheme(<AmountInput {...props} />);

    expect(screen.getByTestId("dollar-sign")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("must call onChange callback on user type", () => {
    renderWithTheme(<AmountInput {...props} />);

    userEvent.clear(screen.getByRole("textbox"));
    userEvent.type(screen.getByRole("textbox"), "3525000");

    expect(props.onChange).toHaveBeenLastCalledWith(35250, "35,250.00");
  });

  it("must display the amount prop as a formatted value", () => {
    renderWithTheme(<AmountInput {...props} />);
    expect(screen.getByRole("textbox")).toHaveValue("25,000.00");
  });

  it("must handle decimal amounts correctly", () => {
    renderWithTheme(<AmountInput {...props} />);

    userEvent.clear(screen.getByRole("textbox"));
    // 350045 → react-currency-input treats as cents: 350045 / 100 = 3500.45
    userEvent.type(screen.getByRole("textbox"), "350045");

    expect(props.onChange).toHaveBeenLastCalledWith(3500.45, "3,500.45");
  });
});
