import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("Home placeholder", () => {
  it("renders the Kenny&Co brand heading", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Kenny&Co");
  });

  it("shows the Partner Manager eyebrow label", () => {
    render(<Home />);
    expect(screen.getByText("Partner Manager")).toBeInTheDocument();
  });
});
