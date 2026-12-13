// Logic for the ICC 2027 registration form: the fields, the Google Form
// question codes they map to, validation, and sending.
//
// The website has no backend of its own. Submitting fills in the Google Form
// "ICC Registration" for the user. If questions are added to or removed from
// the Google Form, update the codes in FORM_KEYS below. To get the codes, use
// "Get pre-filled link" in the form's ⋮ menu: the link lists every entry.<id>.

export const MIN_MEMBERS = 3;
export const MAX_MEMBERS = 6;

export const SOURCE_OPTIONS = [
  "College",
  "LinkedIn",
  "Friends",
  "Facebook",
  "D2C",
  "WhatsApp",
  "Instagram",
  "Other",
] as const;

export const CONSENT_TEXT =
  "By submitting this form, I agree and consent to receive communications and updates about CFA Institute products and services via email, WhatsApp and other channels used by CFA Institute. I have reviewed and acknowledged the Privacy Notice along with the Terms and Conditions therein.";

export interface Member {
  name: string;
  email: string;
  phone: string;
  college: string;
  ktjId: string;
}

export type MemberField = keyof Member;

export interface Registration {
  teamName: string;
  members: Member[];
  source: string;
  sourceOther: string;
  consent: boolean;
}

/** Error messages, keyed by field: "teamName", "members.0.email", "source", ... */
export type Errors = Record<string, string>;

export const memberKey = (index: number, field: MemberField) => `members.${index}.${field}`;

// Google Form question codes (entry ids) for the ICC 2027 form.
export const FORM_KEYS = {
  // The form collects the responder's email separately; we send the leader's.
  responderEmail: "emailAddress",
  teamName: "entry.1253349496",
  source: "entry.1642263435",
  members: [
    { name: "entry.824882389", email: "entry.969648024", phone: "entry.88122446", college: "entry.948541667", ktjId: "entry.428856545" },
    { name: "entry.1161883804", email: "entry.209266464", phone: "entry.365852079", college: "entry.1804982091", ktjId: "entry.131193733" },
    { name: "entry.1938281860", email: "entry.1174990904", phone: "entry.1700242632", college: "entry.817740858", ktjId: "entry.462406332" },
    { name: "entry.976039954", email: "entry.518010326", phone: "entry.146212977", college: "entry.1801110414", ktjId: "entry.1899947754" },
    { name: "entry.827086674", email: "entry.1442402607", phone: "entry.806263106", college: "entry.813283132", ktjId: "entry.928777125" },
    { name: "entry.1816834217", email: "entry.762103693", phone: "entry.145813934", college: "entry.735524971", ktjId: "entry.474989780" },
  ] satisfies Record<MemberField, string>[],
} as const;

// The Google Form has 6 pages (team, leader, member 2, member 3, additional
// members, source). Google only saves every page if we say all were visited.
export const FORM_PAGE_HISTORY = "0,1,2,3,4,5";

const OTHER_OPTION = "__other_option__";

export const emptyMember = (): Member => ({ name: "", email: "", phone: "", college: "", ktjId: "" });

export const emptyRegistration = (): Registration => ({
  teamName: "",
  members: Array.from({ length: MAX_MEMBERS }, emptyMember),
  source: SOURCE_OPTIONS[0],
  sourceOther: "",
  consent: false,
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Accepts Indian and international numbers: an optional +, then 7 to 15 digits. */
export const isValidPhone = (value: string) => /^\+?\d{7,15}$/.test(value.replace(/[\s\-().]/g, ""));

export const isValidEmail = (value: string) => EMAIL_RE.test(value.trim());

const memberHasAnyValue = (m: Member) => Object.values(m).some((v) => v.trim() !== "");

const REQUIRED_MEMBER_FIELDS: MemberField[] = ["name", "email", "phone", "college"];

export function validate(reg: Registration): Errors {
  const errors: Errors = {};

  if (!reg.teamName.trim()) errors.teamName = "Enter your team name.";

  const seenEmails = new Map<string, number>();

  reg.members.forEach((member, i) => {
    const required = i < MIN_MEMBERS || memberHasAnyValue(member);
    if (!required) return;

    for (const field of REQUIRED_MEMBER_FIELDS) {
      if (!member[field].trim()) errors[memberKey(i, field)] = "This field is required.";
    }

    const email = member.email.trim().toLowerCase();
    if (email && !isValidEmail(email)) {
      errors[memberKey(i, "email")] = "Enter a valid email address, like name@example.com.";
    } else if (email && seenEmails.has(email)) {
      errors[memberKey(i, "email")] = `Member ${seenEmails.get(email)! + 1} already uses this email.`;
    } else if (email) {
      seenEmails.set(email, i);
    }

    if (member.phone.trim() && !isValidPhone(member.phone)) {
      errors[memberKey(i, "phone")] = "Enter a valid phone number, like +91 98765 43210.";
    }
  });

  if (!SOURCE_OPTIONS.includes(reg.source as (typeof SOURCE_OPTIONS)[number])) {
    errors.source = "Choose an option.";
  } else if (reg.source === "Other" && !reg.sourceOther.trim()) {
    errors.sourceOther = "Tell us where you heard about ICC.";
  }

  if (!reg.consent) errors.consent = "Please tick this box to register.";

  return errors;
}

/** The members that will be sent: the 3 required ones, then any optional member with something filled in. */
export const membersToSend = (reg: Registration): Member[] =>
  reg.members.filter((m, i) => i < MIN_MEMBERS || memberHasAnyValue(m));

/** Turns a valid registration into the body the Google Form expects. */
export function buildPayload(reg: Registration): URLSearchParams {
  const body = new URLSearchParams();
  const members = membersToSend(reg);

  body.append(FORM_KEYS.responderEmail, members[0].email.trim());
  body.append(FORM_KEYS.teamName, reg.teamName.trim());

  // Optional members are packed into slots 4, 5, 6 in order, with no gaps.
  FORM_KEYS.members.forEach((keys, slot) => {
    const member = members[slot] ?? emptyMember();
    (Object.keys(keys) as MemberField[]).forEach((field) => {
      body.append(keys[field], member[field].trim());
    });
  });

  if (reg.source === "Other") {
    body.append(FORM_KEYS.source, OTHER_OPTION);
    body.append(`${FORM_KEYS.source}.other_option_response`, reg.sourceOther.trim());
  } else {
    body.append(FORM_KEYS.source, reg.source);
  }

  body.append("pageHistory", FORM_PAGE_HISTORY);
  return body;
}

/**
 * Sends the registration to the Google Form.
 *
 * Google does not let a website read its reply ("no-cors"), so this can only
 * detect network failures, which make fetch throw. It cannot tell whether
 * Google accepted the answers.
 */
export async function submitRegistration(
  reg: Registration,
  endpoint: string,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  await fetchImpl(endpoint, {
    method: "POST",
    mode: "no-cors",
    body: buildPayload(reg),
  });
}
