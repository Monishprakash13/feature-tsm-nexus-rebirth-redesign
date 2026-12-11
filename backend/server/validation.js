const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const APPLICATION_REQUIRED = [
  "name",
  "email",
  "company",
  "website",
  "role",
  "what_you_sell",
  "ideal_customer",
  "primary_offer",
  "website_contribution",
  "whats_wrong",
  "investigate_most",
  "primary_conversion",
];

const APPLICATION_FIELDS = [
  ...APPLICATION_REQUIRED,
  "phone",
  "linkedin",
  "avg_customer_value",
  "monthly_leads",
  "website_customers",
  "additional_context",
];

const APPLICATION_LIMITS = {
  name: 200,
  email: 254,
  phone: 80,
  company: 200,
  website: 500,
  role: 200,
  linkedin: 500,
  what_you_sell: 5000,
  ideal_customer: 5000,
  primary_offer: 5000,
  website_contribution: 5000,
  whats_wrong: 5000,
  investigate_most: 5000,
  primary_conversion: 1000,
  avg_customer_value: 500,
  monthly_leads: 500,
  website_customers: 500,
  additional_context: 5000,
};

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function normalizeFields(body, fields, requiredFields, limits = {}) {
  const errors = [];
  const result = {};

  for (const field of fields) {
    const raw = body[field];
    if (raw === undefined || raw === null) {
      result[field] = "";
      continue;
    }
    if (typeof raw !== "string") {
      errors.push({ loc: ["body", field], msg: "Must be text." });
      continue;
    }

    const value = raw.trim();
    const maxLength = limits[field] || 5000;
    if (value.length > maxLength) {
      errors.push({ loc: ["body", field], msg: `Must be ${maxLength} characters or fewer.` });
      continue;
    }
    result[field] = value;
  }

  for (const field of requiredFields) {
    const value = result[field] || "";
    if (!value) {
      errors.push({ loc: ["body", field], msg: "Required." });
    } else if (field !== "email" && value.length < 2) {
      errors.push({ loc: ["body", field], msg: "Please add a little more detail." });
    }
  }

  if (result.email && !EMAIL_PATTERN.test(result.email)) {
    errors.push({ loc: ["body", "email"], msg: "Enter a valid email address." });
  }

  return { fields: result, errors };
}

function validateApplication(body) {
  if (!isRecord(body)) {
    return { fields: null, errors: [{ loc: ["body"], msg: "Expected an object." }] };
  }

  const { fields, errors } = normalizeFields(
    body,
    APPLICATION_FIELDS,
    APPLICATION_REQUIRED,
    APPLICATION_LIMITS
  );
  if (fields.website && fields.website.length < 4) {
    errors.push({ loc: ["body", "website"], msg: "Enter a valid website." });
  }
  for (const field of ["agree_honest", "agree_context", "agree_findings"]) {
    fields[field] = body[field] === true;
  }
  return { fields, errors };
}

function validateContact(body) {
  if (!isRecord(body)) {
    return { fields: null, errors: [{ loc: ["body"], msg: "Expected an object." }] };
  }

  const { fields, errors } = normalizeFields(
    body,
    ["name", "email", "phone", "company", "website", "subject", "message"],
    ["name", "email", "subject", "message"],
    { name: 200, email: 254, phone: 80, company: 200, website: 500, subject: 300, message: 5000 }
  );
  if (fields.message && fields.message.length < 5) {
    errors.push({ loc: ["body", "message"], msg: "Please add a little more detail." });
  }
  return { fields, errors };
}

function validateGuideLead(body) {
  if (!isRecord(body)) {
    return { fields: null, errors: [{ loc: ["body"], msg: "Expected an object." }] };
  }
  return normalizeFields(
    body,
    ["name", "email", "phone"],
    ["email"],
    { name: 200, email: 254, phone: 80 }
  );
}

function hasHoneypot(body) {
  return isRecord(body) && typeof body.company_fax === "string" && body.company_fax.trim() !== "";
}

export {
  APPLICATION_FIELDS,
  EMAIL_PATTERN,
  hasHoneypot,
  validateApplication,
  validateContact,
  validateGuideLead,
};
