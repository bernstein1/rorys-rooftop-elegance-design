import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import ChicagoInquiry from "./ChicagoInquiry";
import useTripleSeatEmbed from "@/hooks/useTripleSeatEmbed";
import { CHICAGO_HOSTED_FORM_URL } from "@/lib/chicago/inquiry";

vi.mock("@/hooks/useTripleSeatEmbed", () => ({ default: vi.fn() }));
const mockEmbed = vi.mocked(useTripleSeatEmbed);
afterEach(() => { cleanup(); delete (window as any).TS; vi.clearAllMocks(); });

describe("Chicago inquiry destination", () => {
  it("loads form 51883 and offers the same hosted fallback when loading fails", () => {
    mockEmbed.mockReturnValue({ status: "error", error: "Failed to load" });
    render(<ChicagoInquiry />);
    expect(mockEmbed).toHaveBeenCalledWith(expect.objectContaining({ leadFormId: 51883 }));
    expect(screen.getByRole("link", { name: "Trouble with the form? Open it in a new tab" })).toHaveAttribute("href", CHICAGO_HOSTED_FORM_URL);
    expect(screen.getByRole("link")).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("status")).toHaveTextContent("Please use the link below");
  });

  it("retains supplied fields and tracking values, with no synthetic company field", () => {
    mockEmbed.mockReturnValue({ status: "loading", error: null });
    const { rerender } = render(<ChicagoInquiry />);
    const container = document.getElementById("chicago-tripleseat")!;
    container.innerHTML = `<input type="hidden" name="lead_form_id" value="44808" />
      <div class="ts_company"><label for="lead_company">Company</label><input id="lead_company" name="lead[company]" value="Real Company" /></div>
      <div class="ts_start_time"><input name="lead[start_time]" value="6:00pm" /></div>
      <input type="hidden" name="lead[campaign_source]" value="google" />
      <input type="hidden" name="lead[gclid]" value="click-id" />`;
    (window as any).TS = {};
    mockEmbed.mockReturnValue({ status: "ready", error: null });
    rerender(<ChicagoInquiry />);
    expect(container.querySelector<HTMLInputElement>("[name=lead_form_id]")!.value).toBe("51883");
    expect(screen.getByLabelText("Company")).toHaveValue("Real Company");
    expect(container.querySelector(".ts_start_time")).not.toBeNull();
    expect(container.querySelector<HTMLInputElement>("[name='lead[campaign_source]']")!.value).toBe("google");
    expect(container.querySelector<HTMLInputElement>("[name='lead[gclid]']")!.value).toBe("click-id");
    const notes = { val: vi.fn().mockReturnValue("Birthday") };
    const form = { find: vi.fn().mockReturnValue(notes), append: vi.fn() };
    (window as any).TS.custom_pre_submit_hook(form);
    expect(notes.val).toHaveBeenCalledWith("Location: Chicago\nBirthday");
    expect(form.append).not.toHaveBeenCalled();
  });
});