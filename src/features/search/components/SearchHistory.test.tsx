import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import SearchHistory from "./SearchHistory";

describe("SearchHistory", () => {
  it("renders history items", () => {
    render(
      <SearchHistory
        history={["batman", "spiderman"]}
        onSelect={() => {}}
      />
    );

    expect(screen.getByText("batman")).toBeInTheDocument();
    expect(screen.getByText("spiderman")).toBeInTheDocument();
  });

  it("calls onSelect when clicked", () => {
    const handleSelect = vi.fn();

    render(
      <SearchHistory
        history={["batman"]}
        onSelect={handleSelect}
      />
    );

    fireEvent.click(screen.getByText("batman"));

    expect(handleSelect).toHaveBeenCalledWith("batman");
  });
});