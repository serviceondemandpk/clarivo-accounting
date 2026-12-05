"use client";

import { useState } from "react";
import { site } from "@/config/site";

function ContactItem({ label, value }) {
  return (
    <div className="border-b border-[#28312e] py-4">
      <p className="mb-2 text-[14px] font-medium text-[#929996]">
        {label}
      </p>

      <p className="text-[18px] font-semibold tracking-[-0.01em] text-[#f0f1f0]">
        {value}
      </p>
    </div>
  );
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-[13px] font-semibold text-[#aeb3b0]"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="
          h-[48px]
          w-full
          rounded-[10px]
          border
          border-[#353e3b]
          bg-[#252c29]
          px-3
          text-[15px]
          text-[#f0f2f1]
          outline-none
          placeholder:text-[#777d7a]
          transition
          focus:border-[#247d70]
          focus:ring-1
          focus:ring-[#247d70]
        "
      />
    </div>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // -----------------------------
  // Input Change
  // -----------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------
  // Submit Form
  // -----------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Unable to send your message. Please try again later.");
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result?.message || "Unable to send your message."
        );
      }

      // Success
      setStatus({
        type: "success",
        message:
          "Message sent successfully. We will get back to you soon.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
      });

    } catch (error) {
      console.error(error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact-section"
      className="
        scroll-mt-24
        min-h-screen
        bg-[#07100d]
        px-5
        py-20
        text-white
        sm:px-8
        lg:px-12
        lg:py-24
      "
    >
      <div className="mx-auto max-w-[1280px]">

        <div
          className="
            grid
            grid-cols-1
            gap-14
            lg:grid-cols-[1fr_480px]
            lg:items-start
            lg:gap-16
            xl:grid-cols-[1fr_500px]
          "
        >

          {/* ===================================== */}
          {/* LEFT CONTENT */}
          {/* ===================================== */}

          <div className="max-w-[580px]">

            {/* Label */}

            <p
              className="
                mb-7
                text-[13px]
                font-semibold
                uppercase
                tracking-[0.02em]
                text-[#72c8bc]
              "
            >
              Contact
            </p>

            {/* Heading */}

            <h1
              className="
                page-title
                text-[clamp(2rem,7.5vw,2.8rem)]
                font-medium
                leading-[1.02]
                tracking-[-0.04em]
                md:text-[2.75rem]
              "
            >
              <span className="block text-[#f4f5f4]">
                Book a free
              </span>

              <span className="block text-[#f4f5f4]">
                consultation
              </span>

              <span className="block text-[#727775]">
                or just ask a question
              </span>
            </h1>

            {/* Description */}

            <p
              className="
                mt-7
                max-w-[520px]
                text-[16px]
                leading-[1.55]
                text-[#9a9f9c]
              "
            >
              Tell us a little about your business. Our accounting and tax team will reply within one business day with a time to talk and a clear scope quote.


            </p>

            {/* Contact Details */}

            <div className="mt-8">

              <ContactItem
                label="Phone"
                value={site.contact.phone}
              />

              <ContactItem
                label="Email"
                value={site.contact.email}
              />

              <ContactItem
                label="Office"
                value={site.contact.address}
              />

              <ContactItem
                label="Hours"
                value="By appointment"
              />

            </div>

          </div>

          {/* ===================================== */}
          {/* RIGHT FORM */}
          {/* ===================================== */}

          <div
            className="
              rounded-[20px]
              border
              border-[#29332f]
              bg-[#151d1a]
              p-6
              sm:p-7
              lg:p-7
            "
          >

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* NAME */}

              <FormField
                label="Your name"
                name="name"
                placeholder="Jordan Lee"
                value={formData.name}
                onChange={handleChange}
              />

              {/* EMAIL */}

              <FormField
                label="Work email"
                name="email"
                type="email"
                placeholder="jordan@company.com"
                value={formData.email}
                onChange={handleChange}
              />

              {/* COMPANY */}

              <FormField
                label="Company"
                name="company"
                placeholder="Lee Studio"
                value={formData.company}
                onChange={handleChange}
              />

              {/* MESSAGE */}

              <div>

                <label
                  htmlFor="message"
                  className="
                    mb-2
                    block
                    text-[13px]
                    font-semibold
                    text-[#aeb3b0]
                  "
                >
                  What do you need help with?
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Taxes, books, payroll, catch-up work..."
                  className="
                    w-full
                    resize-none
                    rounded-[10px]
                    border
                    border-[#353e3b]
                    bg-[#252c29]
                    px-3
                    py-3
                    text-[15px]
                    text-[#f0f2f1]
                    outline-none
                    placeholder:text-[#777d7a]
                    transition
                    focus:border-[#247d70]
                    focus:ring-1
                    focus:ring-[#247d70]
                  "
                />

              </div>

              {/* ================================= */}
              {/* STATUS MESSAGE */}
              {/* ================================= */}

              {status.message && (
                <div
                  className={`
                    rounded-[8px]
                    border
                    px-3
                    py-3
                    text-[13px]
                    ${
                      status.type === "success"
                        ? "border-[#245c53] bg-[#123b35] text-[#8de0d2]"
                        : "border-[#653d3d] bg-[#351d1d] text-[#f0a5a5]"
                    }
                  `}
                >
                  {status.message}
                </div>
              )}

              {/* ================================= */}
              {/* SUBMIT BUTTON */}
              {/* ================================= */}

              <button
                type="submit"
                disabled={loading}
                className="
                  w-full
                  rounded-[10px]
                  bg-[#126b60]
                  px-5
                  py-3.5
                  text-[15px]
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#168071]
                  active:scale-[0.99]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {loading ? "Sending..." : "Send message"}
              </button>

              {/* Disclaimer */}

              <p
                className="
                  pt-0.5
                  text-[12px]
                  leading-[1.5]
                  text-[#777d7a]
                "
              >
                We reply within one business day. Your details stay
                with our team.
              </p>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
