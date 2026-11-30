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
  Copy,
  Check,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { motion } from "framer-motion";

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
  const [copied, setCopied] = useState(false);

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

  const copyEmail = () => {
    if (personalInfo.email) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-transparent border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-zinc-300">
            <Mail className="w-3.5 h-3.5 text-sky-400" />
            <span>LET&apos;S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Looking for a Full Stack Developer?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Whether you want to discuss full-time roles, software architecture, or engineering collaboration, feel free to reach out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <SpotlightCard className="p-6 sm:p-7 bg-zinc-950/80 border border-white/[0.1] space-y-5">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Direct Contact
              </h3>

              <div className="space-y-3.5">
                {/* Email with copy */}
                {personalInfo.email && (
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] transition-colors hover:border-white/[0.15]"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2 rounded-lg bg-white/[0.04] text-sky-400 shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-[11px] font-mono text-zinc-500 block">Email Address</span>
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="text-xs sm:text-sm font-medium text-white hover:text-sky-300 transition-colors truncate block"
                        >
                          {personalInfo.email}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={copyEmail}
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                      title="Copy email"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </motion.div>
                )}

                {/* Location */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="p-2 rounded-lg bg-white/[0.04] text-white shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-zinc-500 block">Location</span>
                    <span className="text-xs sm:text-sm font-medium text-white">
                      {personalInfo.location.city}, {personalInfo.location.state}, {personalInfo.location.country}
                    </span>
                  </div>
                </div>

                {/* Phone */}
                {personalInfo.phone && (
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="p-2 rounded-lg bg-white/[0.04] text-emerald-400 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-zinc-500 block">Phone</span>
                      <span className="text-xs sm:text-sm font-medium text-white">
                        {personalInfo.phone}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Social profiles */}
              <div className="pt-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  Profiles:
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {personalInfo.linkedin && (
                    <motion.a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] text-xs font-medium text-zinc-300 hover:text-white transition-all group cursor-pointer"
                    >
                      <LinkedinIcon className="w-4 h-4 text-sky-400" />
                      <span>LinkedIn</span>
                    </motion.a>
                  )}

                  {personalInfo.github && (
                    <motion.a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] text-xs font-medium text-zinc-300 hover:text-white transition-all group cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4 text-white" />
                      <span>GitHub</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8 bg-zinc-950/80 border border-white/[0.1] shadow-2xl">
              <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs text-zinc-400 mb-6 font-mono">
                Submissions are processed securely through the API endpoint.
              </p>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{responseMsg}</p>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{responseMsg}</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                      YOUR NAME *
                    </label>
                    <input
                      {...register("name")}
                      placeholder="e.g. Alex Chen"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] focus:border-white/[0.25] text-white text-sm outline-none transition-all placeholder:text-zinc-600"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                      YOUR EMAIL *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] focus:border-white/[0.25] text-white text-sm outline-none transition-all placeholder:text-zinc-600"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                    SUBJECT *
                  </label>
                  <input
                    {...register("subject")}
                    placeholder="e.g. Full Stack Developer Opportunity"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] focus:border-white/[0.25] text-white text-sm outline-none transition-all placeholder:text-zinc-600"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                    MESSAGE *
                  </label>
                  <textarea
                    {...register("message")}
                    rows={5}
                    placeholder="Share role specifics, project requirements, or discuss engineering..."
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-white/[0.08] focus:border-white/[0.25] text-white text-sm outline-none transition-all placeholder:text-zinc-600 resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit button with spring physics */}
                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-black bg-white hover:bg-zinc-200 disabled:opacity-50 transition-all duration-200 cursor-pointer shadow-md"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-black" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-black" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
