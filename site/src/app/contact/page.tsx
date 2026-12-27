"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MapPin, CheckCircle2, Clock } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { BRAND } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Please enter at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading
          title="Contact Us"
          subtitle="Book a private fitting, inquire about dates, or connect with our Vadodara styling team."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-5 bg-[#064442] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#D4B86A] mb-3">
                Get in Touch
              </h2>
              <p className="text-sm text-white/80 leading-relaxed mb-7">
                We would love to help you find the perfect designer outfit for
                your wedding, reception, sangeet, or festive celebration.
              </p>

              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#D4B86A]" />
                  <a href={BRAND.phoneHref} className="hover:text-[#D4B86A]">
                    {BRAND.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#D4B86A]" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-[#D4B86A] break-all"
                  >
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#D4B86A]" />
                  <span>{BRAND.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#D4B86A]" />
                  <span>{BRAND.hours}</span>
                </li>
              </ul>
            </div>

            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 h-11 rounded-full bg-[#B18B35] text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#9c782a] transition-colors"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E7DFCF] p-7 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#064442] mx-auto mb-3" />
                <h3 className="font-display text-2xl font-semibold text-[#064442]">
                  Message Received (Demo)
                </h3>
                <p className="mt-2 text-sm text-[#6D716B]">
                  Thank you for reaching out. In this preview build, inquiries
                  are not sent to a live server yet—please also reach us via
                  WhatsApp or phone.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 h-10 px-6 rounded-full border border-[#064442] text-[#064442] text-sm font-medium cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      {...register("name")}
                      placeholder="Your name"
                      className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      {...register("phone")}
                      placeholder="+91 98765 43210"
                      className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                    Email *
                  </label>
                  <input
                    {...register("email")}
                    placeholder="you@example.com"
                    className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
                    Event Date &amp; Inquiry *
                  </label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Tell us about your event date, preferred outfit style, and any questions..."
                    className="w-full p-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-700 mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
