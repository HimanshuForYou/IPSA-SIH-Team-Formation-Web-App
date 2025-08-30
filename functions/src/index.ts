/**
 * Import function triggers from the cloud-functions package.
 */
// FIX: Update to Firebase Functions v2 syntax. The project is using a version that defaults to v2, causing the error.
import { onValueCreated } from "firebase-functions/v2/database";
import * as admin from "firebase-admin";
import * as sgMail from "@sendgrid/mail";

admin.initializeApp();

// IMPORTANT: Set your API key in the Firebase environment using the CLI:
// firebase functions:config:set sendgrid.key="YOUR_NEW_SENDGRID_API_KEY"
// FIX: In Firebase Functions v2, config is accessed via process.env. Keys are uppercased and dots are replaced with underscores.
const SENDGRID_API_KEY = process.env.SENDGRID_KEY;
if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
} else {
  console.warn("SENDGRID_KEY environment variable not set. Email sending will fail.");
}

/**
 * Sends an email using a SendGrid template when a new document is created in the 'mail' collection.
 */
// FIX: Updated to v2 onValueCreated trigger and handler signature to match the v1 'onCreate' behavior.
export const sendWelcomeEmail = onValueCreated("/mail/{pushId}",
  async (event) => {
    // We only want to trigger on create, not on update or delete.
    if (event.data.before.exists() || !event.data.after.exists()) {
      return;
    }

    const data = event.data.after.val();

    if (!SENDGRID_API_KEY) {
      console.error("Cannot send email: SENDGRID_KEY is not configured.");
      return;
    }

    const msg = {
      to: data.to,
      from: "sih.ipsa.team.builder@gmail.com", // IMPORTANT: Use your verified SendGrid sender email
      templateId: data.templateId, // e.g., 'd-xxxxxxxxxxxxxxxxxxxxxxxx'
      dynamic_template_data: data.dynamic_template_data || {},
    };

    try {
      await sgMail.send(msg);
      console.log("Welcome email sent successfully to:", data.to);
    } catch (error) {
      console.error("Error sending email:", error);
      if ((error as any).response) {
        console.error((error as any).response.body);
      }
    }
  });
