"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { personalInfo } from "@/config/portfolio";
import {
  Mail,
  Send,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setStatus("loading");
    setResponseMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resData = await res.json();

      if (res.ok && resData.success) {
        setStatus("success");
        setResponseMsg(resData.message || "Message sent successfully!");
        reset();
      } else {
        setStatus("error");
        setResponseMsg(resData.message || "Failed to deliver message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setResponseMsg("Network error. Please try sending an email directly to the address on the left.");
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-[#06080e] border-t border-white/[0.08]">
      {/* Background ambient lighting */}
      <div className="ambient-glow -bottom-10 right-1/4 w-96 h-96 bg-blue-600/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Have a project in mind or looking for a Full Stack Developer?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Let&apos;s connect. Whether you are discussing full-time opportunities, software architecture, or engineering collaboration, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Channels & Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-zinc-950/60 border border-white/[0.08] p-6 sm:p-7 space-y-6 shadow-xl">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Direct Contact Channels
              </h3>

              <div className="space-y-4">
                {/* Email */}
                {personalInfo.email && (
                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-xs font-mono text-zinc-400 block">Email Address</span>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-sm font-medium text-white hover:text-blue-400 transition-colors truncate block"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* Location */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 block">Current Location</span>
                    <span className="text-sm font-medium text-white">
                      {personalInfo.location.city}, {personalInfo.location.state}, {personalInfo.location.country}
                    </span>
                  </div>
                </div>

                {/* Phone if provided */}
                {personalInfo.phone && (
                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-zinc-400 block">Phone / Mobile</span>
                      <span className="text-sm font-medium text-white">{personalInfo.phone}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Social profiles */}
              <div className="pt-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Professional Profiles:
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {personalInfo.linkedin && (
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-blue-600/15 border border-white/[0.06] hover:border-blue-500/30 text-xs font-medium text-zinc-300 hover:text-white transition-all group"
                    >
                      <LinkedinIcon className="w-4 h-4 text-blue-400" />
                      <span>LinkedIn</span>
                    </a>
                  )}

                  {personalInfo.github && (
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] text-xs font-medium text-zinc-300 hover:text-white transition-all group"
                    >
                      <GithubIcon className="w-4 h-4 text-zinc-300" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-zinc-950/70 border border-white/[0.08] p-6 sm:p-8 shadow-2xl">
              <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs text-zinc-400 mb-6">
                Fill in the details below. All submissions are processed securely through the API route.
              </p>

              {status === "success" && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{responseMsg}</p>
                </div>
              )}

              {status === "error" && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{responseMsg}</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Your Name <span className="text-blue-400">*</span>
                    </label>
                    <input
                      {...register("name")}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-blue-500/60 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-zinc-600"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Your Email <span className="text-blue-400">*</span>
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="e.g. john@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-blue-500/60 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-zinc-600"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Subject <span className="text-blue-400">*</span>
                  </label>
                  <input
                    {...register("subject")}
                    placeholder="e.g. Full Stack Developer Opportunity / Engineering Discussion"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-blue-500/60 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-zinc-600"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Message <span className="text-blue-400">*</span>
                  </label>
                  <textarea
                    {...register("message")}
                    rows={5}
                    placeholder="Describe your project, position details, or inquiry here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-blue-500/60 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-zinc-600 resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-blue-500/25 border border-blue-400/30 cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
