"use client";

import React, { useState } from "react";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";

// local import
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function ContactSection() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      fullname: fd.get("fullname"),
      email: fd.get("email"),
      message: fd.get("message"),
    };
    setLoading(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_SERVICE_ID!,
        process.env.NEXT_PUBLIC_TEMPLATE_ID!,
        data,
        {
          publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY!,
        }
      );
      console.log("SUCCESS!");
    } catch (err) {
      if (err instanceof EmailJSResponseStatus) {
        console.log("EMAILJS FAILED...", err);
        return;
      }
      console.log("ERROR", err);
    } finally {
      setLoading(false);
    }

    console.log("Form submitted:", data);
  };

  return (
    <section id="contact" className="scroll-mt-16 w-full py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
            Contact Me
          </h2>
          <p className="mt-2 text-neutral-500 text-sm md:text-base">
            I'd love to hear from you — send a message and I will get back soon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Illustration: show on top in mobile, on right in desktop */}
          <div className="order-1 md:order-2 flex items-center justify-center">
            <img
              src="/contact.svg"
              alt="Contact illustration"
              className="w-full max-w-md"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Form: show below illustration in mobile, on left in desktop */}
          <div className="mx-auto w-full max-w-md order-2 md:order-1">
            <div className="shadow-input w-full rounded-2xl bg-white p-6 dark:bg-black">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col gap-2">
                  <LabelInputContainer>
                    <Label htmlFor="fullname">Full name</Label>
                    <Input
                      id="fullname"
                      name="fullname"
                      placeholder="Afrit Bagani"
                      type="text"
                      required
                    />
                  </LabelInputContainer>
                </div>

                <LabelInputContainer>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    type="email"
                    required
                  />
                </LabelInputContainer>

                <LabelInputContainer>
                  <Label htmlFor="message">Message</Label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Write your message..."
                    className={cn(
                      "w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-neutral-800 dark:bg-black dark:text-white"
                    )}
                    required
                  />
                </LabelInputContainer>

                <button
                  type="submit"
                  disabled={loading}
                  className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
                >
                  {loading ? "Sending ..." : `Send Message`}
                  <BottomGradient />
                </button>

                <div className="my-4 h-px w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
