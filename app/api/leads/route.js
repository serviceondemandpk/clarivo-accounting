import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getHomeContent } from "@/lib/api/content";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export async function POST(request) {
  let lead;
  try {
    lead = await request.json();
  } catch {
    return NextResponse.json({ message: "Please check the form and try again." }, { status: 400 });
  }

  if (lead.website) return NextResponse.json({ ok: true });
  const fullName = String(lead.fullName || "").trim();
  const email = String(lead.email || "").trim();
  const phone = String(lead.phone || "").trim();
  const service = String(lead.service || "").trim();
  const message = String(lead.message || "").trim();
  const { services } = await getHomeContent();
  const allowedServices = new Set(services.map((service) => service.title));

  if (fullName.length < 2 || fullName.length > 120 || !emailPattern.test(email) || email.length > 254 || phone.length < 7 || phone.length > 25 || !allowedServices.has(service) || message.length > 2000) {
    return NextResponse.json({ message: "Please check your contact details and selected service." }, { status: 400 });
  }

  const emailServiceId = process.env.EMAILJS_SERVICE_ID;
  const emailTemplateId = process.env.EMAILJS_TEMPLATE_ID;
  const emailPublicKey = process.env.EMAILJS_PUBLIC_KEY;
  if (!emailServiceId || !emailTemplateId || !emailPublicKey) {
    return NextResponse.json({ message: "The callback form is being connected. Please try again later." }, { status: 503 });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
  if (Boolean(supabaseUrl) !== Boolean(supabaseAnonKey)) {
    return NextResponse.json({ message: "Lead storage is not fully configured. Please try again later." }, { status: 503 });
  }

  if (supabaseUrl && supabaseAnonKey) {
    const supabase = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } });
    const { error } = await supabase.from("leads").insert({ full_name: fullName, email, phone, service, message: message || null, source: "website-contact" });
    if (error) return NextResponse.json({ message: "We could not save your request. Please try again shortly." }, { status: 502 });
  }

  const emailMessage = [`Service: ${service}`, message && `Message: ${message}`].filter(Boolean).join("\n\n");
  let emailResponse;
  try {
    emailResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: emailServiceId,
        template_id: emailTemplateId,
        user_id: emailPublicKey,
        template_params: {
          from_name: fullName,
          from_email: email,
          phone,
          message: emailMessage,
        },
      }),
    });
  } catch (error) {
    console.error("EmailJS request failed.", error);
    return NextResponse.json({ message: "We could not email your request. Please try again shortly." }, { status: 502 });
  }
  if (!emailResponse.ok) {
    console.error("EmailJS rejected the callback request.", { status: emailResponse.status });
    return NextResponse.json({ message: "We could not email your request. Please try again shortly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
