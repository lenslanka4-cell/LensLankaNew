"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-80px)] bg-surface text-on-surface py-section-gap px-gutter flex items-center justify-center relative overflow-hidden">
        {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="max-w-6xl w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Left Column: Admin Details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-8 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <div className="flex flex-col items-center md:items-start">
            <span className="text-primary font-bold tracking-widest text-label-sm uppercase mb-3 block">
              Get in Touch
            </span>
            <h1 className="text-headline-xl font-headline-xl text-on-surface mb-6 leading-tight">
              We'd love to hear from you.
            </h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-md leading-relaxed">
              Whether you have a question about our services, need help with your account, or just want to say hello, our team is ready to answer all your questions.
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-surface-container w-full max-w-sm md:max-w-none mx-auto md:mx-0">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-1">Our Office</h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  123 Wedding Avenue,
                  <br />
                  Colombo 03,
                  <br />
                  Sri Lanka
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-1">Email Us</h3>
                <p className="text-body-md text-on-surface-variant">
                  <a href="mailto:hello@ceylonwedding.com" className="hover:text-primary transition-colors">
                    hello@ceylonwedding.com
                  </a>
                </p>
                <p className="text-body-md text-on-surface-variant mt-1">
                  <a href="mailto:support@ceylonwedding.com" className="hover:text-primary transition-colors">
                    support@ceylonwedding.com
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-1">Call Us</h3>
                <p className="text-body-md text-on-surface-variant">
                  <a href="tel:+94771234567" className="hover:text-primary transition-colors">
                    +94 77 123 4567
                  </a>
                </p>
                <p className="text-label-sm text-on-surface-variant mt-1 uppercase tracking-wider">
                  Mon-Fri from 9am to 6pm
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <div className="glass-card p-6 md:p-10 rounded-2xl soft-shadow border border-surface-container relative overflow-hidden text-center md:text-left">
            <h2 className="text-headline-lg font-headline-lg text-on-surface mb-8">Send an Inquiry</h2>
            
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[40px]">check_circle</span>
                </div>
                <h3 className="text-headline-md text-on-surface mb-2">Message Sent!</h3>
                <p className="text-body-md text-on-surface-variant mb-8">
                  Thank you for reaching out. We'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 bg-surface-container text-on-surface hover:bg-surface-variant rounded-full font-label-sm uppercase tracking-widest transition-colors duration-300"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-label-sm text-on-surface-variant font-bold uppercase tracking-widest ml-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-surface border border-surface-container rounded-xl px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-label-sm text-on-surface-variant font-bold uppercase tracking-widest ml-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-surface border border-surface-container rounded-xl px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-label-sm text-on-surface-variant font-bold uppercase tracking-widest ml-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-surface border border-surface-container rounded-xl px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="How can we help?"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-label-sm text-on-surface-variant font-bold uppercase tracking-widest ml-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-surface border border-surface-container rounded-xl px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none custom-scrollbar"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-on-primary rounded-xl font-label-sm uppercase tracking-widest hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <span className="material-symbols-outlined text-[18px]">send</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
    <Footer />
    </>
  );
}
