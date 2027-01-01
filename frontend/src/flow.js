export const FUNDING_OPTIONS = [
  { value: "Blocked account", hint: "Money held in a German blocked account (Sperrkonto)." },
  { value: "Scholarship", hint: "A scholarship that covers your living costs." },
  { value: "Declaration of commitment", hint: "A person in Germany guarantees your costs (Verpflichtungserklärung)." },
  { value: "Family support", hint: "Your family pays and can show bank statements." },
  { value: "Own income", hint: "You earn money from a job in Germany." },
  { value: "Other", hint: "Another way you pay for your stay. You describe it on the next line." },
];

export const INSURANCE_OPTIONS = [
  { value: "Public", hint: "For example TK, AOK or Barmer." },
  { value: "Private", hint: "A private insurer with cover valid in Germany." },
];

const FUNDING_DOC = {
  "Blocked account": "Blocked account confirmation letter",
  "Scholarship": "Scholarship award letter",
  "Declaration of commitment": "Declaration of commitment (Verpflichtungserklärung) and the sponsor’s income proof",
  "Family support": "Family support letter and recent bank statements",
  "Own income": "Employment contract and your last three payslips",
};

export function checklistFor(state) {
  const answers = state.answers || {};
  const city = state.city || "your city";
  const isExtension = (state.process || "").includes("extension");
  const items = [];
  const add = (id, label, why) => items.push({ id, label, why });

  add("passport", "Valid passport", "Needed for every application");
  add("photo", "Biometric passport photo", "Needed for every application");
  if (isExtension) {
    add("permit", "Your current residence permit card", "You chose an extension");
    add("enrolment", "Enrolment certificate for the current semester", "You chose an extension");
  } else {
    add("visa", "Entry visa or proof of legal entry", "You chose a new application");
    add("admission", "Admission letter or enrolment certificate", "You chose a new application");
  }
  add("address", "Confirmation of your registered address", `Asked for by the foreigners’ office in ${city}`);

  const insName = (answers.insuranceName || "").trim();
  if (answers.insurance === "Private") {
    add(
      "insurance",
      insName ? `Private health insurance certificate from ${insName}` : "Private health insurance certificate valid in Germany",
      "You have private health insurance"
    );
  } else if (answers.insurance === "Public") {
    add(
      "insurance",
      insName ? `Health insurance confirmation from ${insName}` : "Public health insurance confirmation",
      "You have public health insurance"
    );
  }

  if (answers.funding === "Other") {
    const means = (answers.fundingOther || "").trim();
    add(
      "funding",
      means ? `Proof of your financial means: ${means}` : "Proof of your financial means",
      "You chose: Other"
    );
  } else if (FUNDING_DOC[answers.funding]) {
    add("funding", FUNDING_DOC[answers.funding], `You chose: ${answers.funding}`);
  }
  return items;
}

export const APPLICATION_FIELDS = [
  { key: "surname", label: "Surname", type: "text", source: "passport" },
  { key: "givenNames", label: "Given names", type: "text", source: "passport" },
  { key: "birthDate", label: "Date of birth", type: "date", source: "passport" },
  { key: "nationality", label: "Nationality", type: "text", source: "passport" },
  { key: "passportNumber", label: "Passport number", type: "text", source: "passport" },
  { key: "passportExpiry", label: "Passport valid until", type: "date", source: "passport" },
  { key: "address", label: "Address in Germany", type: "text", source: "user" },
  { key: "email", label: "Email", type: "email", source: "account" },
  { key: "university", label: "University", type: "text", source: "user" },
  { key: "funding", label: "How you finance your stay", type: "funding", source: "answer" },
  { key: "fundingOther", label: "Your means of financial proof", type: "text", source: "answer" },
  { key: "insurance", label: "Health insurance type", type: "insurance", source: "answer" },
  { key: "insuranceName", label: "Name of your health insurance", type: "text", source: "answer" },
];

// The "other means" field only appears when the student chose "Other".
export const visibleFields = (app) =>
  APPLICATION_FIELDS.filter((d) => d.key !== "fundingOther" || app.funding === "Other");

// Fields that are kept in sync with the answers on the Questions page.
export const ANSWER_KEYS = ["funding", "fundingOther", "insurance", "insuranceName"];

export function deriveApplication(state, user) {
  const p = (state.passport && state.passport.data) || {};
  const a = state.answers || {};
  return {
    surname: p.surname || "",
    givenNames: p.givenNames || "",
    birthDate: p.birthDate || "",
    nationality: p.nationality || "",
    passportNumber: p.passportNumber || "",
    passportExpiry: p.passportExpiry || "",
    address: "",
    email: (user && user.email) || "",
    university: "",
    funding: a.funding || "",
    fundingOther: a.fundingOther || "",
    insurance: a.insurance || "",
    insuranceName: a.insuranceName || "",
  };
}

export const fmtDate = (v) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
  return m ? `${m[3]}.${m[2]}.${m[1]}` : v || "";
};

export const formatSize = (b) =>
  b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`;