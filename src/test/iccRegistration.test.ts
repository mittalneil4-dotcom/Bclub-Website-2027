import { describe, it, expect, vi } from "vitest";
import {
  FORM_KEYS,
  FORM_PAGE_HISTORY,
  buildPayload,
  emptyRegistration,
  isValidPhone,
  memberKey,
  submitRegistration,
  validate,
  type Registration,
} from "@/lib/iccRegistration";

const member = (n: number) => ({
  name: `Member ${n}`,
  email: `member${n}@example.com`,
  phone: `+91 98765 4321${n}`,
  college: "IIT Kharagpur",
  ktjId: "",
});

const validRegistration = (): Registration => {
  const reg = emptyRegistration();
  reg.teamName = "Team Alpha";
  reg.members[0] = member(1);
  reg.members[1] = member(2);
  reg.members[2] = member(3);
  reg.consent = true;
  return reg;
};

describe("FORM_KEYS", () => {
  it("has 6 member slots and no repeated question code", () => {
    expect(FORM_KEYS.members).toHaveLength(6);
    const all = [
      FORM_KEYS.teamName,
      FORM_KEYS.source,
      ...FORM_KEYS.members.flatMap((m) => Object.values(m)),
    ];
    expect(all).toHaveLength(32);
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("validate", () => {
  it("accepts a complete 3-member team", () => {
    expect(validate(validRegistration())).toEqual({});
  });

  it("requires team name, members 1-3 and consent", () => {
    const errors = validate(emptyRegistration());
    expect(errors.teamName).toBeDefined();
    expect(errors.consent).toBeDefined();
    for (const i of [0, 1, 2]) {
      expect(errors[memberKey(i, "name")]).toBeDefined();
      expect(errors[memberKey(i, "email")]).toBeDefined();
      expect(errors[memberKey(i, "phone")]).toBeDefined();
      expect(errors[memberKey(i, "college")]).toBeDefined();
      expect(errors[memberKey(i, "ktjId")]).toBeUndefined();
    }
    expect(errors[memberKey(3, "name")]).toBeUndefined();
  });

  it("treats spaces-only values as empty", () => {
    const reg = validRegistration();
    reg.teamName = "   ";
    expect(validate(reg).teamName).toBeDefined();
  });

  it("requires the rest of an optional member once any field is filled", () => {
    const reg = validRegistration();
    reg.members[4].name = "Half Filled";
    const errors = validate(reg);
    expect(errors[memberKey(4, "name")]).toBeUndefined();
    expect(errors[memberKey(4, "email")]).toBeDefined();
    expect(errors[memberKey(4, "college")]).toBeDefined();
    expect(errors[memberKey(3, "name")]).toBeUndefined();
  });

  it("rejects bad emails, bad phones and repeated emails", () => {
    const reg = validRegistration();
    reg.members[0].email = "not-an-email";
    reg.members[1].phone = "12ab";
    reg.members[2].email = "MEMBER2@example.com";
    const errors = validate(reg);
    expect(errors[memberKey(0, "email")]).toMatch(/valid email/);
    expect(errors[memberKey(1, "phone")]).toMatch(/valid phone/);
    expect(errors[memberKey(2, "email")]).toMatch(/Member 2 already/);
  });

  it("needs text when the source is Other", () => {
    const reg = validRegistration();
    reg.source = "Other";
    expect(validate(reg).sourceOther).toBeDefined();
    reg.sourceOther = "A poster";
    expect(validate(reg)).toEqual({});
  });
});

describe("isValidPhone", () => {
  it.each(["9876543210", "+91 98765 43210", "+1 (415) 555-0100", "033-2228 1234"])("accepts %s", (p) => {
    expect(isValidPhone(p)).toBe(true);
  });
  it.each(["", "12345", "phone", "+91 98765 4321O"])("rejects %s", (p) => {
    expect(isValidPhone(p)).toBe(false);
  });
});

describe("buildPayload", () => {
  it("sends the leader's email, trimmed values and every page", () => {
    const reg = validRegistration();
    reg.teamName = "  Team Alpha  ";
    const body = buildPayload(reg);
    expect(body.get("emailAddress")).toBe("member1@example.com");
    expect(body.get(FORM_KEYS.teamName)).toBe("Team Alpha");
    expect(body.get(FORM_KEYS.members[2].college)).toBe("IIT Kharagpur");
    expect(body.get(FORM_KEYS.members[3].name)).toBe("");
    expect(body.get(FORM_KEYS.source)).toBe("College");
    expect(body.get("pageHistory")).toBe(FORM_PAGE_HISTORY);
  });

  it("packs optional members into slots 4, 5, 6 without gaps", () => {
    const reg = validRegistration();
    reg.members[5] = { ...member(6), ktjId: "KTJ-6" };
    const body = buildPayload(reg);
    expect(body.get(FORM_KEYS.members[3].name)).toBe("Member 6");
    expect(body.get(FORM_KEYS.members[3].ktjId)).toBe("KTJ-6");
    expect(body.get(FORM_KEYS.members[5].name)).toBe("");
  });

  it("sends Other with its own text", () => {
    const reg = validRegistration();
    reg.source = "Other";
    reg.sourceOther = "A poster";
    const body = buildPayload(reg);
    expect(body.get(FORM_KEYS.source)).toBe("__other_option__");
    expect(body.get(`${FORM_KEYS.source}.other_option_response`)).toBe("A poster");
  });
});

describe("submitRegistration", () => {
  it("posts to the Google Form without reading the reply", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null));
    await submitRegistration(validRegistration(), "https://example.test/formResponse", fetchMock);
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://example.test/formResponse");
    expect(init.method).toBe("POST");
    expect(init.mode).toBe("no-cors");
    expect(init.body).toBeInstanceOf(URLSearchParams);
  });

  it("fails when the network fails", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(
      submitRegistration(validRegistration(), "https://example.test/formResponse", fetchMock),
    ).rejects.toThrow();
  });
});
