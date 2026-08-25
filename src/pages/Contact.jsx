// src/pages/Contact.jsx

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import Container from "../components/common/Container";
import { BRAND } from "../constants";

const faqs = [
  {
    q: "How can I track my food order?",
    a: "Once you place an order, you can track its real-time status under your Profile > Track Orders section or via the tracking link sent to your phone number.",
  },
  {
    q: "What are your delivery hours and charges?",
    a: "We deliver daily from 11:00 AM to 01:00 AM. Delivery charges depend on your distance from our nearest branch and are calculated at checkout.",
  },
  {
    q: "Do you cater for large events or parties?",
    a: "Yes! We offer catering for corporate events, weddings, and private parties. Please send us an inquiry through the form or call our direct helpline.",
  },
  {
    q: "How can I reserve a table in advance?",
    a: "You can book a table directly through our Table Reservation page or by calling our hotline at least 2 hours prior to your visit.",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: "",
      });
    }, 1200);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#fffaf7] mt-30">
      {/* HERO BANNER SECTION */}
      <div className="relative overflow-hidden bg-[#171717] py-14 text-white sm:py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop')` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/80 to-transparent" />

        <Container>
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ed1c24]/30 bg-[#ed1c24]/20 px-4 py-1.5 backdrop-blur-md">
              <Sparkles size={14} className="text-[#ed1c24]" />
              <span className="font-poppins text-xs font-bold uppercase tracking-widest text-white">
                We Are Here To Help
              </span>
            </div>

            <h1 className="mt-4 font-poppins text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Get In Touch With <span className="text-[#ed1c24]">Us</span>
            </h1>

            <p className="mt-2 font-poppins text-xs leading-relaxed text-gray-300 sm:text-sm">
              Have a question about our menu, delivery, or reservations? Send us a message or visit us today.
            </p>
          </div>
        </Container>
      </div>

      {/* PAGE CONTENT */}
      <div className="py-10 sm:py-16">
        <Container>
          {/* TOP CONTACT CARDS */}
          {/* MODERN REDESIGNED CONTACT CARDS */}
<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
  {/* Phone Card */}
  <a
    href={`tel:${BRAND?.phone || "+923001234567"}`}
    className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ed1c24]/30 hover:shadow-xl hover:shadow-[#ed1c24]/5"
  >
    {/* Subtle Accent Glow */}
    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#ed1c24]/5 transition-transform duration-500 group-hover:scale-150" />
    <div className="absolute left-0 top-0 h-1 w-full bg-transparent transition-colors duration-300 group-hover:bg-[#ed1c24]" />

    <div className="relative z-10 flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff1f1] text-[#ed1c24] ring-1 ring-[#ed1c24]/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#ed1c24] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#ed1c24]/30">
        <Phone size={22} />
      </div>
      <div>
        <p className="font-poppins text-[10px] font-black uppercase tracking-widest text-gray-400">
          Direct Helpline
        </p>
        <p className="mt-1 font-poppins text-base font-black text-[#171717] transition-colors group-hover:text-[#ed1c24]">
          {BRAND?.phone || "+92 300 123 4567"}
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gray-50 px-2.5 py-0.5 font-poppins text-[10px] font-semibold text-gray-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          24/7 Available
        </span>
      </div>
    </div>
  </a>

  {/* Email Card */}
  <a
    href={`mailto:${BRAND?.email || "hello@lahoridarbar.com"}`}
    className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ed1c24]/30 hover:shadow-xl hover:shadow-[#ed1c24]/5"
  >
    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#ed1c24]/5 transition-transform duration-500 group-hover:scale-150" />
    <div className="absolute left-0 top-0 h-1 w-full bg-transparent transition-colors duration-300 group-hover:bg-[#ed1c24]" />

    <div className="relative z-10 flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff1f1] text-[#ed1c24] ring-1 ring-[#ed1c24]/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#ed1c24] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#ed1c24]/30">
        <Mail size={22} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-poppins text-[10px] font-black uppercase tracking-widest text-gray-400">
          Email Address
        </p>
        <p className="mt-1 truncate font-poppins text-sm font-black text-[#171717] transition-colors group-hover:text-[#ed1c24]">
          {BRAND?.email || "hello@lahoridarbar.com"}
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#fff1f1] px-2.5 py-0.5 font-poppins text-[10px] font-semibold text-[#ed1c24]">
          Fast Response
        </span>
      </div>
    </div>
  </a>

  {/* Location Card */}
  <div className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ed1c24]/30 hover:shadow-xl hover:shadow-[#ed1c24]/5">
    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#ed1c24]/5 transition-transform duration-500 group-hover:scale-150" />
    <div className="absolute left-0 top-0 h-1 w-full bg-transparent transition-colors duration-300 group-hover:bg-[#ed1c24]" />

    <div className="relative z-10 flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff1f1] text-[#ed1c24] ring-1 ring-[#ed1c24]/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#ed1c24] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#ed1c24]/30">
        <MapPin size={22} />
      </div>
      <div>
        <p className="font-poppins text-[10px] font-black uppercase tracking-widest text-gray-400">
          Our Location
        </p>
        <p className="mt-1 font-poppins text-xs font-black text-[#171717]">
          23-B MM Alam Rd, Gulberg III
        </p>
        <p className="mt-0.5 font-poppins text-[11px] font-medium text-gray-400">
          Lahore, Pakistan
        </p>
      </div>
    </div>
  </div>

  {/* Opening Hours Card */}
  <div className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/5">
    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-500/5 transition-transform duration-500 group-hover:scale-150" />
    <div className="absolute left-0 top-0 h-1 w-full bg-transparent transition-colors duration-300 group-hover:bg-amber-500" />

    <div className="relative z-10 flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-amber-500/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30">
        <Clock size={22} />
      </div>
      <div>
        <p className="font-poppins text-[10px] font-black uppercase tracking-widest text-gray-400">
          Opening Hours
        </p>
        <p className="mt-1 font-poppins text-xs font-black text-[#171717]">
          11:00 AM – 01:00 AM
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-poppins text-[10px] font-bold text-emerald-600">
          Open 7 Days a Week
        </span>
      </div>
    </div>
  </div>
</div>

          {/* MAIN SECTION: FORM & GOOGLE MAP */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* CONTACT FORM */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2">
                <MessageSquare size={18} className="text-[#ed1c24]" />
                <h2 className="font-poppins text-xl font-black text-[#171717]">
                  Send Us A Message
                </h2>
              </div>
              <p className="mt-1 font-poppins text-xs text-gray-400">
                Fill out the form below and our team will contact you within 24 hours.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 size={40} className="mx-auto text-emerald-500" />
                  <h3 className="mt-3 font-poppins text-lg font-bold text-emerald-900">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-1 font-poppins text-xs text-emerald-700">
                    Thank you for reaching out. Our representative will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-xl bg-emerald-600 px-6 py-2.5 font-poppins text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="font-poppins text-xs font-bold text-[#171717]">
                        Full Name <span className="text-[#ed1c24]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Muhammad Muzammil"
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 font-poppins text-xs font-medium text-[#171717] transition focus:border-[#ed1c24] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="font-poppins text-xs font-bold text-[#171717]">
                        Email Address <span className="text-[#ed1c24]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. muzammil@example.com"
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 font-poppins text-xs font-medium text-[#171717] transition focus:border-[#ed1c24] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="font-poppins text-xs font-bold text-[#171717]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 0313 8318499"
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 font-poppins text-xs font-medium text-[#171717] transition focus:border-[#ed1c24] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="font-poppins text-xs font-bold text-[#171717]">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 font-poppins text-xs font-medium text-[#171717] transition focus:border-[#ed1c24] focus:bg-white focus:outline-none"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Order Support">Order Support</option>
                        <option value="Table Reservation">Table Reservation</option>
                        <option value="Catering & Events">Catering & Events</option>
                        <option value="Feedback">Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-poppins text-xs font-bold text-[#171717]">
                      Your Message <span className="text-[#ed1c24]">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your query or detailed message here..."
                      className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/50 p-4 font-poppins text-xs font-medium text-[#171717] transition focus:border-[#ed1c24] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ed1c24] py-3.5 font-poppins text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-[#ed1c24]/20 transition-all hover:bg-[#c91017] active:scale-95 disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* FIXED MAP & LOCATION EMBED */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
                <div className="border-b border-gray-100 p-4">
                  <h3 className="font-poppins text-sm font-bold text-[#171717]">
                    Find Us On Google Maps
                  </h3>
                </div>
                <div className="h-[450px] w-full">
                  <iframe
                    title="Restaurant Location Map"
                    src="https://maps.google.com/maps?q=MM+Alam+Rd,+Gulberg+III,+Lahore&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* FAQ ACCORDION SECTION */}
          <div className="mt-16 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
            <div className="text-center">
              <h2 className="font-poppins text-2xl font-black text-[#171717]">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 font-poppins text-xs text-gray-400">
                Quick answers to common questions about our food and services
              </p>
            </div>

            <div className="mx-auto mt-8 max-w-3xl divide-y divide-gray-100">
              {faqs.map((faq, idx) => (
                <div key={idx} className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between text-left font-poppins text-sm font-bold text-[#171717] transition hover:text-[#ed1c24]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-gray-400 transition-transform duration-200 ${
                        openFaq === idx ? "rotate-180 text-[#ed1c24]" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2 font-poppins text-xs leading-relaxed text-gray-500">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Contact;