import { Resend } from "resend";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: "Please check your contact details and try again." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json(
      { success: false, message: "Please check your contact details and try again." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  // -----------------------------
  // Validation
  // -----------------------------

  try {
    if (!name || !email || !message) {
      return Response.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return Response.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        {
          status: 400,
        }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !contactEmail || !fromEmail) {
      console.error("Contact API configuration is incomplete.");
      return Response.json(
        {
          success: false,
          message: "The contact form is temporarily unavailable. Please try again later.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    // -----------------------------
    // Send Email
    // -----------------------------

    const { data, error } = await resend.emails.send({
      /*
       * For testing you can use:
       *
       * onboarding@resend.dev
       *
       * For production, verify your own domain
       * and use something like:
       *
       * hello@yourdomain.com
       */
      from: fromEmail,

      to: [contactEmail],

      // When you click Reply in your email client,
      // it will reply directly to the person who
      // submitted the form.
      replyTo: email,

      subject: `New contact request from ${name}`,

      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8" />
            <title>New Contact Request</title>
          </head>

          <body
            style="
              margin: 0;
              padding: 40px 20px;
              background: #f4f6f5;
              font-family: Arial, Helvetica, sans-serif;
              color: #202523;
            "
          >

            <div
              style="
                max-width: 600px;
                margin: 0 auto;
                background: #ffffff;
                border-radius: 12px;
                overflow: hidden;
                border: 1px solid #e5e8e6;
              "
            >

              <!-- Header -->

              <div
                style="
                  background: #07100d;
                  padding: 28px;
                "
              >
                <h1
                  style="
                    margin: 0;
                    color: #ffffff;
                    font-size: 22px;
                  "
                >
                  New Contact Request
                </h1>

                <p
                  style="
                    margin: 8px 0 0;
                    color: #9da6a2;
                    font-size: 14px;
                  "
                >
                  Submitted from your website
                </p>
              </div>

              <!-- Content -->

              <div style="padding: 30px;">

                <div style="margin-bottom: 24px;">
                  <p
                    style="
                      margin: 0 0 6px;
                      color: #7a827f;
                      font-size: 12px;
                      font-weight: bold;
                    "
                  >
                    NAME
                  </p>

                  <p
                    style="
                      margin: 0;
                      color: #202523;
                      font-size: 16px;
                    "
                  >
                    ${escapeHtml(name)}
                  </p>
                </div>

                <div style="margin-bottom: 24px;">
                  <p
                    style="
                      margin: 0 0 6px;
                      color: #7a827f;
                      font-size: 12px;
                      font-weight: bold;
                    "
                  >
                    EMAIL
                  </p>

                  <p
                    style="
                      margin: 0;
                      color: #202523;
                      font-size: 16px;
                    "
                  >
                    ${escapeHtml(email)}
                  </p>
                </div>

                <div style="margin-bottom: 24px;">
                  <p
                    style="
                      margin: 0 0 6px;
                      color: #7a827f;
                      font-size: 12px;
                      font-weight: bold;
                    "
                  >
                    COMPANY
                  </p>

                  <p
                    style="
                      margin: 0;
                      color: #202523;
                      font-size: 16px;
                    "
                  >
                    ${escapeHtml(company || "Not provided")}
                  </p>
                </div>

                <div>
                  <p
                    style="
                      margin: 0 0 8px;
                      color: #7a827f;
                      font-size: 12px;
                      font-weight: bold;
                    "
                  >
                    MESSAGE
                  </p>

                  <div
                    style="
                      background: #f5f7f6;
                      border-radius: 8px;
                      padding: 16px;
                      color: #333936;
                      font-size: 15px;
                      line-height: 1.6;
                    "
                  >
                    ${escapeHtml(message).replace(/\n/g, "<br />")}
                  </div>
                </div>

              </div>

              <!-- Footer -->

              <div
                style="
                  border-top: 1px solid #e5e8e6;
                  padding: 20px 30px;
                "
              >
                <p
                  style="
                    margin: 0;
                    color: #8a918e;
                    font-size: 12px;
                  "
                >
                  This email was generated from your website contact form.
                </p>
              </div>

            </div>

          </body>
        </html>
      `,
    });

    // -----------------------------
    // Resend Error
    // -----------------------------

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        {
          success: false,
          message: "Unable to send your message. Please try again.",
        },
        {
          status: 500,
        }
      );
    }

    // -----------------------------
    // Success
    // -----------------------------

    return Response.json({
      success: true,
      message: "Your message has been sent successfully.",
      data,
    });

  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * Escape user input before inserting it into HTML.
 * This prevents HTML injection in the email body.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
