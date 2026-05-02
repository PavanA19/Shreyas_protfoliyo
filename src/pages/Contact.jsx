import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MailCheck, Send, MapPin, Instagram, Facebook, Share2 } from 'lucide-react';
import emailjs from 'emailjs-com';
import { profileData } from '../data/profile';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      "service_goy0uq9",
      "template_itfzk0f",
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      },
      "BikD7Cj0s05CYyN6v"
    )
    .then(() => {
      alert("Enquiry sent successfully!");
      setFormData({ name: '', email: '', phone: '', message: '' });
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      alert("Failed to send enquiry. Please try again.");
    });
  };

  const contactItems = [
    {
      icon: <Phone size={26} strokeWidth={1.5} className="text-white" />,
      label: "Direct Call",
      value: profileData.contact.phones.join(" / ")
    },
    { icon: <MailCheck size={26} strokeWidth={1.5} className="text-white" />, label: "Official Email", value: profileData.contact.email },
    { icon: <MapPin size={26} strokeWidth={1.5} className="text-white" />, label: "Location Base", value: profileData.city },
  ];

  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden bg-black">
      {/* Background Animated Glows Layers */}
      <div className="bg-ambient-glow">
        <div className="glow-circle top-40 -left-60 w-[700px] h-[700px] opacity-25" />
        <div className="glow-circle bottom-40 -right-60 w-[800px] h-[800px] opacity-15" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <SectionTitle
          title="Direct Collaboration"
          subtitle="Booking & Assignments"
          centered
        />

        <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 mt-16 items-start pb-12">

          {/* Contact Details Side */}
          <div className="lg:col-span-5 space-y-12">
            <h2 className="text-[36px] md:text-[44px] font-editorial silver-text-gradient uppercase tracking-widest leading-none font-medium mb-12">Capture the Perfect Frame</h2>
            <p className="text-[18px] md:text-[20px] text-[#cfcfcf] leading-relaxed tracking-widest uppercase opacity-90 border-l-2 border-white/20 pl-8 leading-loose">
              Shreyas is currently open for modelling assignments, brand promotions, and commercial collaborations.
              Please reach out directly or fill the form to inquire about availability and rates.
            </p>

            <div className="space-y-10 pt-4">
              {contactItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-8 group">
                  <div className="w-20 h-20 shrink-0 bg-white/10 border border-white/25 rounded-full flex items-center justify-center [&>svg]:w-7 [&>svg]:h-7 [&>svg]:stroke-[1.5] group-hover:border-white/50 group-hover:scale-110 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.25)] transition-all duration-500">
                    {item.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] uppercase tracking-[0.5em] text-[#cfcfcf] font-black mb-3">{item.label}</span>
                    <span className="text-[18px] uppercase tracking-[0.25em] text-white font-bold leading-none">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-8 pt-10">
              {[Instagram, Facebook, Share2].map((Icon, idx) => (
                <a key={idx} href="#" className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/15 hover:border-white/50 hover:shadow-premium transition-all transform hover:-translate-y-3 duration-400">
                  <Icon size={24} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="p-10 md:p-14 border border-white/25 bg-black/70 backdrop-blur-3xl rounded-[70px] silver-glow shadow-[0_50px_130px_rgba(255,255,255,0.08)]"
            >
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[13px] uppercase tracking-[0.6em] text-[#cfcfcf] ml-6 font-black opacity-80">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter Your Name"
                      className="w-full bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl p-6 text-[17px] text-white placeholder-white/20 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all font-light tracking-widest shadow-inner shadow-black/5"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[13px] uppercase tracking-[0.6em] text-[#cfcfcf] ml-6 font-black opacity-80">Enquiry Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter Your Email"
                      className="w-full bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl p-6 text-[17px] text-white placeholder-white/20 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all font-light tracking-widest shadow-inner shadow-black/5"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[13px] uppercase tracking-[0.6em] text-[#cfcfcf] ml-6 font-black opacity-80">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter Your Mobile Number"
                    className="w-full bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl p-6 text-[17px] text-white placeholder-white/20 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all font-light tracking-widest shadow-inner shadow-black/5"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[13px] uppercase tracking-[0.6em] text-[#cfcfcf] ml-6 font-black opacity-80">Consultation Details</label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Give a brief description of the shoot requirement..."
                    className="w-full bg-white/10 border border-white/20 backdrop-blur-md rounded-[40px] p-7 text-[17px] text-white placeholder-white/20 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all font-light tracking-widest resize-none shadow-inner shadow-black/5"
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03, boxShadow: "0 0 60px rgba(255, 255, 255, 0.45)" }}
                  whileActive={{ scale: 0.97 }}
                  className="w-full btn-premium py-7 text-[18px] font-black group transition-all duration-500 shadow-[0_15px_40px_rgba(255,255,255,0.2)]"
                >
                  SUBMIT ENQUIRY <Send size={24} className="inline-block ml-5 group-hover:translate-x-4 transition-transform" />
                </motion.button>
              </form>
            </motion.div>
          </div>

        </div>

        {/* Cinematic Global Location Block - Optimized Spacing */}
        <div className="mt-32 max-w-[1400px] mx-auto h-[500px] border border-white/25 rounded-[80px] bg-gradient-to-br from-white/15 via-black to-black backdrop-blur-md silver-glow relative overflow-hidden group shadow-[0_50px_160px_rgba(255,255,255,0.1)]">
          <div className="absolute inset-0 bg-gradient-to-bl from-white/8 via-transparent to-white/8" />
          <div className="absolute inset-0 flex items-center justify-center p-10">
            <div className="text-center group-hover:scale-110 transition-transform duration-1000 ease-out">
              <h3 className="text-5xl md:text-[80px] font-editorial silver-text-gradient uppercase tracking-widest leading-none mb-10 italic opacity-15 group-hover:opacity-100 transition-opacity">Bangalore • Worldwide</h3>
              <p className="text-[14px] text-[#cfcfcf] tracking-[1.5em] uppercase opacity-50 font-black leading-loose">UNPARALLELED MODELLING ASSIGNMENTS GLOBALLY</p>
            </div>
          </div>

          <div className="absolute inset-0 opacity-[0.1] pointer-events-none mix-blend-overlay">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4)_1px,transparent_1px)] bg-[length:60px_60px]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
