import { describe, it, expect, vi, afterEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ICCRegistrationForm from "@/components/ICCRegistrationForm";

const fill = (id: string, value: string) =>
  fireEvent.change(document.getElementById(id)!, { target: { value } });

const fillRequired = () => {
  fill("icc-teamName", "Team Alpha");
  for (const i of [0, 1, 2]) {
    fill(`icc-members-${i}-name`, `Member ${i + 1}`);
    fill(`icc-members-${i}-email`, `m${i + 1}@example.com`);
    fill(`icc-members-${i}-phone`, `98765 4321${i}`);
    fill(`icc-members-${i}-college`, "IIT Kharagpur");
  }
  fireEvent.click(screen.getByRole("checkbox"));
};

describe("ICCRegistrationForm", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shows errors and sends nothing when required fields are empty", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ICCRegistrationForm />);

    fireEvent.click(screen.getByRole("button", { name: /register team/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/fix the highlighted fields/i);
    expect(screen.getByText("Enter your team name.")).toBeInTheDocument();
    expect(screen.getByText("Please tick this box to register.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the registration and shows the confirmation", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null));
    vi.stubGlobal("fetch", fetchMock);
    render(<ICCRegistrationForm />);

    fillRequired();
    fireEvent.click(screen.getByRole("button", { name: /register team/i }));

    expect(await screen.findByText("You have successfully registered for ICC 2027.")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledOnce();
    expect((document.getElementById("icc-teamName") as HTMLInputElement).value).toBe("");
  });

  it("keeps the answers and shows an error when the network fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    render(<ICCRegistrationForm />);

    fillRequired();
    fireEvent.click(screen.getByRole("button", { name: /register team/i }));

    await waitFor(() => expect(screen.getByText("Registration not sent")).toBeInTheDocument());
    expect((document.getElementById("icc-teamName") as HTMLInputElement).value).toBe("Team Alpha");
  });
});
