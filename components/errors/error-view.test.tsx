import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ErrorView } from "./error-view";

describe("ErrorView", () => {
  it("shows the eyebrow, title and spanish message", () => {
    render(
      <ErrorView
        eyebrow="Error 404"
        title="No encontramos esta página"
        message="La ruta no existe."
      />,
    );

    expect(screen.getByText("Error 404")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "No encontramos esta página",
    );
    expect(screen.getByText("La ruta no existe.")).toBeInTheDocument();
  });

  it("uses coral red only for the critical tone (§4 regla de oro)", () => {
    const { unmount } = render(
      <ErrorView eyebrow="Algo falló" title="Falla" message="." tone="critical" />,
    );
    expect(screen.getByText("Algo falló")).toHaveStyle({ color: "#ef4444" });
    unmount();

    render(<ErrorView eyebrow="Error 404" title="No está" message="." />);
    expect(screen.getByText("Error 404")).not.toHaveStyle({ color: "#ef4444" });
  });

  it("calls reset when the retry button is pressed", async () => {
    const onRetry = vi.fn();
    render(
      <ErrorView
        eyebrow="Algo falló"
        title="Falla"
        message="."
        onRetry={onRetry}
        retryLabel="Intentar de nuevo"
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Intentar de nuevo" }));

    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("hides the requestId unless DEBUG_UI provides one", () => {
    const { unmount } = render(<ErrorView eyebrow="Algo falló" title="Falla" message="." />);
    expect(screen.queryByText(/request id/i)).not.toBeInTheDocument();
    unmount();

    render(<ErrorView eyebrow="Algo falló" title="Falla" message="." requestId="req-123" />);
    expect(screen.getByText(/req-123/)).toBeInTheDocument();
  });
});
