// Google Apps Script backend for the Business Club website.
// ONE deployment serves both the newsletter form and the contact form.
//
// Setup:
//   1. Create a Google Sheet (keys.google.com new spreadsheet).
//   2. In Apps Script (script.google.com -> New project -> paste this file).
//   3. Add the two sheet tabs: "Newsletter" and "Contacts".
//      - Contacts columns: Name | Email | Message | Timestamp
//   4. Deploy -> New deployment -> type: Web app ->
//      "Execute as": Me  ->  "Who has access": Anyone.
//   5. Copy the /exec URL into src/config.ts for BOTH:
//      NEWSLETTER_ENDPOINT and CONTACT_ENDPOINT.

var OFFICIAL_EMAIL = "info.businessclub.iitkgp@gmail.com";

function doGet(e) {
  return respond({ ok: true, message: "GET not supported; use POST" });
}

function doPost(e) {
  try {
    var p = e.parameter || {};
    var email = String(p.email || p.Email || p.FINSHOTS || "").trim();
    var name = String(p.name || p.Name || "").trim();
    var message = String(p.message || p.Message || "").trim();
    var isContact = Boolean(name || message);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (isContact) {
      if (!email) {
        return respond({ ok: false, error: "Email is required" });
      }
      var contacts = ss.getSheetByName("Contacts");
      if (!contacts) {
        contacts = ss.insertSheet("Contacts");
        contacts.appendRow(["Name", "Email", "Message", "Timestamp"]);
      }
      contacts.appendRow([name, email, message, new Date()]);

      var body =
        "New message from the Business Club website contact form:\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message:\n" + message + "\n\n" +
        "Received on: " + new Date();
      GmailApp.sendEmail(OFFICIAL_EMAIL, "New Contact Form Submission - Business Club Website", body);

      return respond({ ok: true, message: "Contact received" });
    }

    if (!email) {
      return respond({ ok: false, error: "Email is required" });
    }

    var newsletter = ss.getSheetByName("Newsletter");
    if (!newsletter) {
        newsletter = ss.insertSheet("Newsletter");
        newsletter.appendRow(["Email", "Timestamp"]);
    }
    newsletter.appendRow([email, new Date()]);
    return respond({ ok: true, message: "Subscribed" });
  } catch (err) {
    return respond({ ok: false, error: String(err) });
  }
}

function respond(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}