import { FormEvent, useState } from "react";
import { Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ICC_FORM_ENDPOINT } from "@/config";
import {
  CONSENT_TEXT,
  MAX_MEMBERS,
  MIN_MEMBERS,
  SOURCE_OPTIONS,
  emptyRegistration,
  memberKey,
  submitRegistration,
  validate,
  type Errors,
  type Member,
  type MemberField,
  type Registration,
} from "@/lib/iccRegistration";

const inputClass =
  "w-full bg-muted border border-border/50 rounded-md px-4 py-3 text-sm font-body text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors aria-[invalid=true]:border-destructive/70";
const labelClass = "block text-xs font-body uppercase tracking-wider text-foreground/40 mb-2";

const fieldId = (key: string) => `icc-${key.replace(/\./g, "-")}`;

const MEMBER_FIELDS: { field: MemberField; label: string; placeholder: string; type: string; autoComplete?: string }[] = [
  { field: "name", label: "Name", placeholder: "Full name", type: "text", autoComplete: "name" },
  { field: "email", label: "Email ID", placeholder: "name@example.com", type: "email", autoComplete: "email" },
  { field: "phone", label: "Phone Number", placeholder: "+91 98765 43210", type: "tel", autoComplete: "tel" },
  { field: "college", label: "College", placeholder: "College name", type: "text" },
  { field: "ktjId", label: "KTJ ID (optional)", placeholder: "Your KTJ ID", type: "text" },
];

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={`${id}-error`} className="text-xs font-body text-destructive mt-1.5">
      {message}
    </p>
  ) : null;

interface TextFieldProps {
  errorKey: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
}

const TextField = ({ errorKey, label, value, onChange, error, type = "text", placeholder, autoComplete, hint }: TextFieldProps) => {
  const id = fieldId(errorKey);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
      />
      {hint && !error && <p className="text-xs font-body text-foreground/40 mt-1.5">{hint}</p>}
      <FieldError id={id} message={error} />
    </div>
  );
};

const MemberFields = ({
  index,
  member,
  errors,
  onChange,
}: {
  index: number;
  member: Member;
  errors: Errors;
  onChange: (field: MemberField, value: string) => void;
}) => (
  <div className="grid md:grid-cols-2 gap-5">
    {MEMBER_FIELDS.map(({ field, label, placeholder, type, autoComplete }) => (
      <div key={field} className={field === "ktjId" ? "md:col-span-2" : undefined}>
        <TextField
          errorKey={memberKey(index, field)}
          label={label}
          type={type}
          value={member[field]}
          placeholder={placeholder}
          autoComplete={index === 0 ? autoComplete : "off"}
          error={errors[memberKey(index, field)]}
          hint={field === "ktjId" ? "Only if you came here from the Kshitij Techno-Fest website." : undefined}
          onChange={(value) => onChange(field, value)}
        />
      </div>
    ))}
  </div>
);

const memberTitle = (i: number) => (i === 0 ? "Member 1 · Team Leader" : `Member ${i + 1}`);

const optionalIndexes = Array.from({ length: MAX_MEMBERS - MIN_MEMBERS }, (_, k) => MIN_MEMBERS + k);

type Result = "success" | "error" | null;

const ICCRegistrationForm = () => {
  const [reg, setReg] = useState<Registration>(emptyRegistration);
  const [errors, setErrors] = useState<Errors>({});
  const [openMembers, setOpenMembers] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const clearError = (key: string) =>
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const update = <K extends keyof Registration>(key: K, value: Registration[K]) => {
    setReg((prev) => ({ ...prev, [key]: value }));
    clearError(key);
  };

  const updateMember = (index: number, field: MemberField, value: string) => {
    setReg((prev) => ({
      ...prev,
      members: prev.members.map((m, i) => (i === index ? { ...m, [field]: value } : m)),
    }));
    clearError(memberKey(index, field));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const found = validate(reg);
    setErrors(found);
    const keys = Object.keys(found);

    if (keys.length > 0) {
      // Open any optional member with a problem, then move to the first problem.
      const withErrors = optionalIndexes.filter((i) => keys.some((k) => k.startsWith(`members.${i}.`)));
      setOpenMembers((prev) => Array.from(new Set([...prev, ...withErrors.map(String)])));
      requestAnimationFrame(() => document.getElementById(fieldId(keys[0]))?.focus());
      return;
    }

    setSubmitting(true);
    try {
      await submitRegistration(reg, ICC_FORM_ENDPOINT);
      setReg(emptyRegistration());
      setOpenMembers([]);
      setResult("success");
    } catch {
      setResult("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Team */}
        <div className="card-glass rounded-xl p-6 md:p-8">
          <h2 className="text-xl font-display font-bold mb-5">Team</h2>
          <TextField
            errorKey="teamName"
            label="Team Name"
            value={reg.teamName}
            placeholder="Enter your team name"
            error={errors.teamName}
            onChange={(value) => update("teamName", value)}
          />
        </div>

        {/* Members 1–3 (required) */}
        {Array.from({ length: MIN_MEMBERS }, (_, i) => (
          <div key={i} className="card-glass rounded-xl p-6 md:p-8">
            <h2 className="text-xl font-display font-bold mb-5">{memberTitle(i)}</h2>
            <MemberFields
              index={i}
              member={reg.members[i]}
              errors={errors}
              onChange={(field, value) => updateMember(i, field, value)}
            />
          </div>
        ))}

        {/* Members 4–6 (optional) */}
        <div className="card-glass rounded-xl p-6 md:p-8">
          <h2 className="text-xl font-display font-bold mb-1">Additional Members</h2>
          <p className="text-sm font-body text-foreground/50 mb-2">
            Optional. Fill these in only if your team has more than {MIN_MEMBERS} members.
          </p>
          <Accordion type="multiple" value={openMembers} onValueChange={setOpenMembers}>
            {optionalIndexes.map((i) => (
              <AccordionItem key={i} value={String(i)} className="border-border/40 last:border-b-0">
                <AccordionTrigger className="font-display text-lg hover:no-underline hover:text-primary">
                  {memberTitle(i)}
                </AccordionTrigger>
                <AccordionContent className="pt-2 px-1">
                  <MemberFields
                    index={i}
                    member={reg.members[i]}
                    errors={errors}
                    onChange={(field, value) => updateMember(i, field, value)}
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Source, consent, submit */}
        <div className="card-glass rounded-xl p-6 md:p-8 space-y-6">
          <div>
            <label htmlFor={fieldId("source")} className={labelClass}>
              How did you hear about us?
            </label>
            <select
              id={fieldId("source")}
              value={reg.source}
              onChange={(e) => update("source", e.target.value)}
              aria-invalid={errors.source ? true : undefined}
              className={inputClass}
            >
              {SOURCE_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-background">
                  {option}
                </option>
              ))}
            </select>
            <FieldError id={fieldId("source")} message={errors.source} />
          </div>

          {reg.source === "Other" && (
            <TextField
              errorKey="sourceOther"
              label="Please specify"
              value={reg.sourceOther}
              placeholder="Where did you hear about ICC?"
              error={errors.sourceOther}
              onChange={(value) => update("sourceOther", value)}
            />
          )}

          <div>
            <div className="flex items-start gap-3">
              <Checkbox
                id={fieldId("consent")}
                checked={reg.consent}
                onCheckedChange={(checked) => update("consent", checked === true)}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? `${fieldId("consent")}-error` : undefined}
                className="mt-0.5"
              />
              <label htmlFor={fieldId("consent")} className="text-sm font-body text-foreground/60 leading-relaxed cursor-pointer">
                {CONSENT_TEXT}
              </label>
            </div>
            <FieldError id={fieldId("consent")} message={errors.consent} />
          </div>

          {Object.keys(errors).length > 0 && (
            <p role="alert" className="text-sm font-body text-destructive">
              Please fix the highlighted fields and try again.
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md font-body font-medium text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Register Team"} <Send size={16} />
          </button>
        </div>
      </form>

      <Dialog open={result !== null} onOpenChange={(open) => !open && setResult(null)}>
        <DialogContent className="max-w-lg border-primary/20 bg-[#111]">
          {result === "success" ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-primary flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6" /> Registration submitted
                </DialogTitle>
              </DialogHeader>
              <DialogDescription asChild className="font-body text-base text-foreground/70 leading-relaxed space-y-3">
                <div>
                  <p className="text-foreground font-semibold">You have successfully registered for ICC 2027.</p>
                  <p>
                    Business Club runs Indian Case Challenge with Kshitij, IIT Kharagpur's techno-management fest.
                    Watch{" "}
                    <a href="https://ktj.in/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      https://ktj.in/
                    </a>{" "}
                    for further rounds.
                  </p>
                </div>
              </DialogDescription>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-destructive flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6" /> Registration not sent
                </DialogTitle>
              </DialogHeader>
              <DialogDescription className="font-body text-base text-foreground/70 leading-relaxed">
                We couldn't send your registration. Please check your internet connection and try again. Your
                answers are still filled in.
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ICCRegistrationForm;
