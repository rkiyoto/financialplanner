import React from "react";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../utils/test";

import ReachDatePicker from "../";
import userEvent from "@testing-library/user-event";

const props = {
  current: 0,
  prevClick: jest.fn(),
  nextClick: jest.fn(),
};

// getDateFromNow uses new Date(), so we must use fake timers (not Date.now mock)
// to make date-dependent assertions deterministic.
beforeAll(() => {
  jest.useFakeTimers("modern");
  jest.setSystemTime(new Date(1633489186687)); // October 5, 2021
});

afterAll(() => {
  jest.useRealTimers();
});

describe("<ReachDatePicker />", () => {
  it("must render correctly", () => {
    renderWithTheme(<ReachDatePicker {...props} />);

    expect(screen.getByTestId("date-view")).toHaveTextContent("October2021");
  });

  it("must show correct month acording to current modifier", () => {
    renderWithTheme(<ReachDatePicker {...props} current={10} />);

    expect(screen.getByTestId("date-view")).toHaveTextContent("August2022");
  });

  it("must show call previous month action on left arrow button click", () => {
    renderWithTheme(<ReachDatePicker {...props} current={10} />);

    expect(screen.getByTestId("date-view")).toHaveTextContent("August2022");
    userEvent.click(screen.getByRole("button", { name: "arrow-left.svg" }));
    expect(props.prevClick).toHaveBeenCalled();
  });

  it("must show call next month action on right arrow button click", () => {
    renderWithTheme(<ReachDatePicker {...props} current={10} />);

    expect(screen.getByTestId("date-view")).toHaveTextContent("August2022");
    userEvent.click(screen.getByRole("button", { name: "arrow-right.svg" }));
    expect(props.nextClick).toHaveBeenCalled();
  });

  it("must show call previous month action on left arrow keyboard button pressed", async () => {
    renderWithTheme(<ReachDatePicker {...props} current={10} />);

    expect(screen.getByTestId("date-view")).toHaveTextContent("August2022");
    userEvent.click(screen.getByTestId(/picker-container/i)); // This should set focus on picker outer container
    userEvent.keyboard("[ArrowLeft]");
    expect(props.prevClick).toHaveBeenCalled();
  });

  it("must show call next month action on right arrow keyboard button pressed", () => {
    renderWithTheme(<ReachDatePicker {...props} current={10} />);

    expect(screen.getByTestId("date-view")).toHaveTextContent("August2022");
    userEvent.click(screen.getByTestId(/picker-container/i));
    userEvent.keyboard("[ArrowRight]");
    expect(props.nextClick).toHaveBeenCalled();
  });

  it("must disable the previous button when current is 0", () => {
    renderWithTheme(<ReachDatePicker {...props} current={0} />);
    expect(screen.getByRole("button", { name: "arrow-left.svg" })).toBeDisabled();
  });

  it("must disable the previous button when current is 1 (minimum selectable month)", () => {
    renderWithTheme(<ReachDatePicker {...props} current={1} />);
    expect(screen.getByRole("button", { name: "arrow-left.svg" })).toBeDisabled();
  });

  it("must enable the previous button when current is greater than 1", () => {
    renderWithTheme(<ReachDatePicker {...props} current={2} />);
    expect(screen.getByRole("button", { name: "arrow-left.svg" })).not.toBeDisabled();
  });
});
