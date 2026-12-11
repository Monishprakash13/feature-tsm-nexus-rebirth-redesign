import test from "node:test";
import assert from "node:assert/strict";
import { createEmailNotifier, isSmtpConfigured } from "../server/email.js";

const config = {
  smtpHost: "smtp.hostinger.com",
  smtpPort: 465,
  smtpSecure: true,
  smtpUser: "forms@tsmnexus.com",
  smtpPassword: "mailbox-secret",
  mailFrom: "forms@tsmnexus.com",
  mailTo: "monish@tsmnexus.com",
};

test("SMTP notifications use Hostinger SSL and safe customer content", async () => {
  let transportOptions;
  let message;
  const notify = createEmailNotifier(config, {
    transporterFactory(options) {
      transportOptions = options;
      return { async sendMail(input) { message = input; } };
    },
  });

  const status = await notify({
    type: "contact",
    id: "submission-1",
    fields: {
      name: "<Customer>",
      email: "customer@example.com",
      phone: "+1 555 0100",
      subject: "Question",
      message: "Hello <script>alert(1)</script>",
      company_fax: "must not appear",
    },
  });

  assert.equal(status, "sent");
  assert.equal(transportOptions.host, "smtp.hostinger.com");
  assert.equal(transportOptions.port, 465);
  assert.equal(transportOptions.secure, true);
  assert.equal(transportOptions.auth.user, "forms@tsmnexus.com");
  assert.equal(transportOptions.auth.pass, "mailbox-secret");
  assert.equal(message.from, "forms@tsmnexus.com");
  assert.equal(message.to, "monish@tsmnexus.com");
  assert.equal(message.replyTo, "customer@example.com");
  assert.match(message.text, /Phone:\n\+1 555 0100/);
  assert.match(message.html, /&lt;script&gt;/);
  assert.doesNotMatch(message.text, /must not appear/);
});

test("SMTP failures log only safe metadata and return a non-fatal status", async () => {
  const logs = [];
  const notify = createEmailNotifier(config, {
    logger: { error: (entry) => logs.push(entry) },
    transporterFactory: () => ({
      async sendMail() {
        const error = new Error("Contains private transport details");
        error.code = "EAUTH";
        throw error;
      },
    }),
  });

  const status = await notify({
    type: "guide",
    id: "submission-2",
    fields: { name: "Customer", email: "customer@example.com" },
  });

  assert.equal(status, "failed");
  assert.equal(logs.length, 1);
  assert.match(logs[0], /EAUTH/);
  assert.doesNotMatch(logs[0], /private transport details|mailbox-secret|customer@example.com/);
});

test("the environment template password is not treated as an SMTP credential", () => {
  assert.equal(
    isSmtpConfigured({ ...config, smtpPassword: "replace_with_hostinger_mailbox_password" }),
    false
  );
});
