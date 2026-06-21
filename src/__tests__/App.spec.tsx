import React from "react";
import { screen } from "@testing-library/react";
import { render } from "@testing-library/react";
import { App } from "../App";

describe("<App />", () => {
  it("renders without crashing", () => {
    const { container } = render(<App />);
    expect(container).toBeInTheDocument();
  });

  it("renders the saving goal heading", () => {
    render(<App />);
    expect(screen.getByTestId("subtitle-text")).toBeInTheDocument();
  });
});
