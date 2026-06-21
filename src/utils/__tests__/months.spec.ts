import { getDateFromNow } from "../months";

// Freeze time to October 5, 2021 (month index 9) for deterministic assertions.
beforeAll(() => {
  jest.useFakeTimers("modern");
  jest.setSystemTime(new Date(1633489186687));
});

afterAll(() => {
  jest.useRealTimers();
});

describe("getDateFromNow", () => {
  it("returns the current month and year when offset is 0", () => {
    expect(getDateFromNow(0)).toEqual({ month: "October", year: 2021 });
  });

  it("returns the next month in the same year", () => {
    expect(getDateFromNow(1)).toEqual({ month: "November", year: 2021 });
  });

  it("returns December when the offset lands on the last month of the year", () => {
    expect(getDateFromNow(2)).toEqual({ month: "December", year: 2021 });
  });

  it("wraps to January and increments the year when crossing December", () => {
    expect(getDateFromNow(3)).toEqual({ month: "January", year: 2022 });
  });

  it("correctly handles an offset that spans two year boundaries", () => {
    // October + 15 months = January 2023
    expect(getDateFromNow(15)).toEqual({ month: "January", year: 2023 });
  });

  it("correctly handles a large offset spanning multiple years", () => {
    // October + 24 months = October 2023
    expect(getDateFromNow(24)).toEqual({ month: "October", year: 2023 });
  });
});
