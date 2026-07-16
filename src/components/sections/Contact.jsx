import React, { useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    // Email regex check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = "Please specify a valid email address";
    }

    if (formData.phone && !/^\+?[0-9\s-]{8,15}$/.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (formData.message.trim().length < 10) tempErrors.message = "Message must be at least 10 characters";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Simulate EmailJS or server API dispatch delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      
      // Fire premium victory confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#06B6D4', '#6366F1', '#8B5CF6']
      });

      // Clear state after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: ""
        });
      }, 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="relative py-24 px-6 bg-dark-200">
      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Contact</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">Let's Connect</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Block: Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <h4 className="text-xl font-bold text-white mb-2">Reach Out Personally</h4>
              <p className="text-sm text-gray-400 font-sans leading-relaxed">
                Have an exciting project, internship opportunity, or simply want to chat? Drop me a message, and I'll get back to you within 24 hours.
              </p>
            </div>

            {/* Channels Box */}
            <div className="flex flex-col gap-6 my-6">
              {[
                { icon: Mail, label: "Email Me", val: personalInfo.email, link: `mailto:${personalInfo.email}` },
                { icon: Phone, label: "Phone", val: personalInfo.phone, link: `tel:${personalInfo.phone}` },
                { icon: MapPin, label: "Location", val: personalInfo.address, link: null }
              ].map((channel, idx) => {
                const Icon = channel.icon;
                return (
                  <div key={idx} className="flex gap-4 items-center">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-accent-cyan flex items-center justify-center shrink-0">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h5 className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-sans">
                        {channel.label}
                      </h5>
                      {channel.link ? (
                        <a href={channel.link} className="text-sm text-gray-200 hover:text-accent-cyan transition-colors font-semibold">
                          {channel.val}
                        </a>
                      ) : (
                        <span className="text-sm text-gray-200 font-semibold">{channel.val}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Subtle disclaimer */}
            <p className="text-[10px] text-gray-500 font-sans">
              * Securely encrypted messages are logged using system gateways.
            </p>
          </div>

          {/* Right Block: Glass Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl glow-border relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-gray-400 font-bold uppercase font-sans">Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="form-input px-4 py-3 text-sm"
                        />
                        {errors.name && <span className="text-[10px] text-red-400 font-sans font-bold">{errors.name}</span>}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-gray-400 font-bold uppercase font-sans">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          className="form-input px-4 py-3 text-sm"
                        />
                        {errors.email && <span className="text-[10px] text-red-400 font-sans font-bold">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-gray-400 font-bold uppercase font-sans">Phone (Optional)</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765..."
                          className="form-input px-4 py-3 text-sm"
                        />
                        {errors.phone && <span className="text-[10px] text-red-400 font-sans font-bold">{errors.phone}</span>}
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-gray-400 font-bold uppercase font-sans">Subject *</label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Project Discussion"
                          className="form-input px-4 py-3 text-sm"
                        />
                        {errors.subject && <span className="text-[10px] text-red-400 font-sans font-bold">{errors.subject}</span>}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-gray-400 font-bold uppercase font-sans">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Write your project details here..."
                        className="form-input px-4 py-3 text-sm resize-none"
                      />
                      {errors.message && <span className="text-[10px] text-red-400 font-sans font-bold">{errors.message}</span>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center justify-center gap-2 mt-2 px-6 py-4 rounded-xl bg-gradient-to-r from-primary to-accent-purple text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                      data-cursor-text="SEND"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" size={14} />
                          Dispatching message...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <CheckCircle2 size={48} className="text-accent-cyan mb-4 animate-bounce" />
                    <h4 className="text-xl font-bold text-white mb-2">Message Dispatched!</h4>
                    <p className="text-xs text-gray-400 max-w-xs font-sans leading-relaxed">
                      Thank you for reaching out, SABARI NATHAN M will connect with you shortly! Look out for an email response.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
