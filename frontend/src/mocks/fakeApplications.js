const doc = (id, type, fileName, checks) => ({ id, type, fileName, checks });
const field = (label, value, tag) => ({ label, value, tag });

export const initialApplications = [
  {
    id: "A-1001", name: "Meera Rao", type: "Extension", city: "Darmstadt", ai: "green", status: "Ready for review",
    documents: [
      doc("d1", "Passport", "passport-rao.pdf", [["Not expired", true], ["Name matches the form", true]]),
      doc("d2", "Enrolment certificate", "enrolment-ws2026.pdf", [["Current semester", true]]),
      doc("d3", "Health insurance", "insurance-public.pdf", [["Valid until permit end", true]]),
      doc("d4", "Proof of funding", "blocked-account.pdf", [["Amount covers 12 months", true]]),
    ],
    fields: [
      field("Full name", "Meera Rao", "doc"),
      field("Date of birth", "14.03.2000", "doc"),
      field("Passport number", "X1234567", "doc"),
      field("University", "TU Darmstadt", "doc"),
      field("Health insurance", "Public", "answer"),
      field("Entry visa valid until", "2027-06-30", "confirm"),
    ],
    comments: [], appointment: null,
  },
  {
    id: "A-1002", name: "Jun Park", type: "Application", city: "Frankfurt", ai: "yellow", status: "Needs a second look",
    documents: [
      doc("d1", "Passport", "passport-park.pdf", [["Not expired", true], ["Photo page readable", false]]),
      doc("d2", "Enrolment certificate", "enrolment-park.pdf", [["Current semester", true]]),
      doc("d3", "Rental contract", "rental-contract.pdf", [["Address matches the form", true]]),
    ],
    fields: [
      field("Full name", "Jun Park", "doc"),
      field("Date of birth", "02.11.1999", "doc"),
      field("Address", "Sample Street 12, Frankfurt", "answer"),
      field("Responsible office", "Frankfurt foreigners’ office", "inferred"),
    ],
    comments: [], appointment: null,
  },
  {
    id: "A-1003", name: "Ana Silva", type: "Extension", city: "Darmstadt", ai: "red", status: "Waiting for student",
    documents: [
      doc("d1", "Passport", "passport-silva.pdf", [["Valid for the requested permit period", false]]),
      doc("d2", "Proof of funding", "funding-silva.pdf", [["Amount covers 12 months", false]]),
    ],
    fields: [
      field("Full name", "Ana Silva", "doc"),
      field("Passport valid until", "2027-02-01", "doc"),
      field("Monthly funding", "Not stated", "confirm"),
    ],
    comments: [
      { id: "c1", author: "ai_agent", text: "The passport ends before the requested permit period. The funding proof is missing an amount.", createdAt: "2026-12-16T09:00:00Z" },
    ],
    appointment: null,
  },
  {
    id: "A-1004", name: "Omar Haddad", type: "Application", city: "Dieburg", ai: "green", status: "Appointment to set",
    documents: [
      doc("d1", "Passport", "passport-haddad.pdf", [["Not expired", true]]),
      doc("d2", "Enrolment certificate", "enrolment-haddad.pdf", [["Current semester", true]]),
      doc("d3", "Health insurance", "insurance-haddad.pdf", [["Valid until permit end", true]]),
    ],
    fields: [
      field("Full name", "Omar Haddad", "doc"),
      field("Date of birth", "21.07.2001", "doc"),
      field("Health insurance", "Private", "answer"),
    ],
    comments: [], appointment: null,
  },
];