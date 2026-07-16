"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { PROFILE } from "@/utils/constants";
import GlassCard from "../ui/GlassCard";
import MagneticButton from "../ui/MagneticButton";
import { Send, Mail, Code, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatus("idle");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    // Developer safeguard fallback if keys are missing
    if (!serviceId || !templateId || !publicKey) {
      console.log("EmailJS keys not configured. Simulating submit:");
      const formData = new FormData(formRef.current);
      console.log("Name:", formData.get("user_name"));
      console.log("Email:", formData.get("user_email"));
      console.log("Message:", formData.get("message"));

      setTimeout(() => {
        setLoading(false);
        setStatus("success");
        formRef.current?.reset();
      }, 1000);
      return;
    }

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(
        () => {
          setLoading(false);
          setStatus("success");
          formRef.current?.reset();
        },
        (error) => {
          setLoading(false);
          setStatus("error");
          setErrorMessage(error.text || "Submission failed. Please try again.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen py-20 xs:py-24 relative flex items-center justify-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <span className="text-accent-cyan font-space text-sm tracking-widest uppercase font-semibold">
            07. Reach Out
          </span>
          <h2 className="text-3xl md:text-4xl font-space font-bold tracking-tight text-white uppercase">
            Let's Connect
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mt-2" />
        </div>

        {/* Contact Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Info & Social links */}
          <div className="col-span-1 lg:col-span-5 flex flex-col space-y-6">
            <GlassCard className="h-full justify-between flex flex-col relative overflow-hidden">
              
              <div className="space-y-6">
                <div className="flex items-center space-x-2 text-accent-cyan">
                  <Sparkles size={20} className="animate-pulse" />
                  <h3 className="font-space text-lg font-bold uppercase tracking-wider text-white">
                    Drop a Message
                  </h3>
                </div>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  Have an interesting project, internship opportunity, or algorithm challenge to discuss? Reach out and I'll respond as soon as possible.
                </p>
              </div>

              {/* Social links grid */}
              <div className="space-y-4 pt-12">
                <h4 className="font-space text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  Secure Channels
                </h4>
                
                <div className="flex flex-wrap gap-3">
                  
                  {/* LinkedIn */}
                  <MagneticButton
                    href={PROFILE.linkedin}
                    className="p-3 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-xl hover:bg-[#0077B5]/20 hover:border-[#0077B5]/30 transition-all flex items-center justify-center"
                  >
                    <FaLinkedin size={18} />
                  </MagneticButton>

                  {/* GitHub */}
                  <MagneticButton
                    href={PROFILE.github}
                    className="p-3 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-xl hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center"
                  >
                    <FaGithub size={18} />
                  </MagneticButton>

                  {/* LeetCode */}
                  <MagneticButton
                    href={PROFILE.leetcode}
                    className="p-3 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-xl hover:bg-[#FFA116]/20 hover:border-[#FFA116]/30 transition-all flex items-center justify-center"
                  >
                    <Code size={18} />
                  </MagneticButton>

                  {/* Instagram */}
                  <MagneticButton
                    href={PROFILE.instagram}
                    className="p-3 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-xl hover:bg-[#E1306C]/20 hover:border-[#E1306C]/30 transition-all flex items-center justify-center"
                  >
                    <FaInstagram size={18} />
                  </MagneticButton>

                  {/* Email */}
                  <MagneticButton
                    href={`mailto:${PROFILE.email}`}
                    className="p-3 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-xl hover:bg-accent-cyan/20 hover:border-accent-cyan/30 transition-all flex items-center justify-center"
                  >
                    <Mail size={18} />
                  </MagneticButton>

                </div>
              </div>

            </GlassCard>
          </div>

          {/* Right Panel: Interactive Form */}
          <div className="col-span-1 lg:col-span-7">
            <GlassCard className="hover:border-accent-violet/20">
              <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                
                {/* Name Input */}
                <div className="relative group">
                  <label className="block text-xs font-space font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-accent-cyan transition-colors">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    className="w-full bg-white/5 border border-white/5 focus:border-accent-cyan/50 focus:bg-white/[0.07] px-4 py-3.5 rounded-lg text-white font-space text-sm placeholder-gray-600 outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email Input */}
                <div className="relative group">
                  <label className="block text-xs font-space font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-accent-cyan transition-colors">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    className="w-full bg-white/5 border border-white/5 focus:border-accent-cyan/50 focus:bg-white/[0.07] px-4 py-3.5 rounded-lg text-white font-space text-sm placeholder-gray-600 outline-none transition-all"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Message Input */}
                <div className="relative group">
                  <label className="block text-xs font-space font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-accent-cyan transition-colors">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="w-full bg-white/5 border border-white/5 focus:border-accent-cyan/50 focus:bg-white/[0.07] px-4 py-3.5 rounded-lg text-white font-space text-sm placeholder-gray-600 outline-none transition-all resize-none"
                    placeholder="Describe your project, ideas, or questions..."
                  />
                </div>

                {/* Status Banners */}
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-3 bg-teal-500/10 border border-teal-500/30 text-teal-400 px-4 py-3.5 rounded-lg font-space text-xs font-semibold"
                  >
                    <CheckCircle2 size={16} />
                    <span>Message received! I'll get back to you shortly.</span>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 px-4 py-3.5 rounded-lg font-space text-xs font-semibold"
                  >
                    <AlertCircle size={16} />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

                {/* Glow Submit Button */}
                <div className="pt-2">
                  <MagneticButton
                    className={`w-full py-4 font-space text-xs uppercase tracking-widest font-bold rounded-lg transition-all flex items-center justify-center space-x-3 cursor-pointer ${
                      loading
                        ? "bg-white/10 text-gray-500"
                        : "bg-white text-bg-void hover:bg-accent-cyan hover:shadow-[0_0_25px_rgba(0,245,255,0.35)]"
                    }`}
                  >
                    {loading ? (
                      <span>Transmitting Packet...</span>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send size={12} />
                      </>
                    )}
                  </MagneticButton>
                </div>

              </form>
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
}
