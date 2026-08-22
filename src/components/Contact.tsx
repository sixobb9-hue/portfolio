import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mail, User } from 'lucide-react';

export default function Contact() {
  // Form hooks
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [formSending, setFormSending] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMsg.trim()) return;

    setFormSending(true);
    setFormError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          message: formMsg,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setFormSuccess(true);
      // Reset form fields
      setFormName('');
      setFormEmail('');
      setFormMsg('');

      // Auto clear after 5s
      setTimeout(() => setFormSuccess(false), 5000);
    } catch (err: any) {
      console.error('Contact form submission failed:', err);
      setFormError("Couldn't send your message. Please try again or email me directly.");
    } finally {
      setFormSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-transparent border-t border-white/5">
      {/* Background neon elements */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-82 h-82 bg-purple-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#06b6d4]">
            05 // SYNC_CHANNELS
          </span>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Connect <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">With Me</span>
          </h2>
          <p className="mt-4 text-sm text-slate-400">
            Have a project description, business proposition, or just want to chat with my virtual self? Submit the secure message form below.
          </p>
        </div>

        <div className="max-w-2xl mx-auto flex flex-col gap-6">
          <div className="p-6 sm:p-8 rounded-2xl glass-card relative overflow-hidden">
            <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-cyan-400" />
              Secure Mail Form
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              Direct dispatch to haitem primary inbox. Ether-guaranteed reply within 24h.
            </p>

            <form onSubmit={handleFormSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">
                  Your Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder=""
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/5 focus:border-cyan-400/50 rounded-xl text-slate-200 text-sm focus:outline-none transition-colors duration-300 cursor-none"
                  />
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">
                  Your Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder=""
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/5 focus:border-cyan-400/50 rounded-xl text-slate-200 text-sm focus:outline-none transition-colors duration-300 cursor-none"
                  />
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">
                  Message Packet
                </label>
                <textarea
                  rows={4}
                  required
                  value={formMsg}
                  onChange={(e) => setFormMsg(e.target.value)}
                  placeholder="Describe your web design scope or freelancing project..."
                  className="w-full p-4 bg-white/5 border border-white/5 focus:border-cyan-400/50 rounded-xl text-slate-200 text-sm focus:outline-none focus:ring-0 transition-colors duration-300 resize-none cursor-none"
                />
              </div>

              <button
                type="submit"
                disabled={formSending || formSuccess}
                className={`w-full py-3.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-none ${
                  formSuccess
                    ? 'bg-green-500 text-slate-950 font-black'
                    : 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 hover:shadow-lg hover:shadow-cyan-400/20'
                }`}
              >
                {formSending ? (
                  <>DELIVERING_PACKET...</>
                ) : formSuccess ? (
                  <>SENT_SUCCESSFULLY_✓</>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    DISPATCH_MESSAGE_
                  </>
                )}
              </button>
            </form>

            {/* Instant validation details */}
            <AnimatePresence>
              {formSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-[11px] text-green-400 font-mono text-center"
                >
                  🚀 Packet delivered to Javlonbek's console node! Talk is cheap, emails are fast. Thanks!
                </motion.div>
              )}
              {formError && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-[11px] text-red-400 font-mono text-center"
                >
                  ⚠️ {formError}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Micro details node info */}
          <div className="p-5 rounded-2xl border border-white/5 bg-black/30 font-mono text-xs text-slate-400 flex flex-col gap-2.5">
            <span className="text-[#06b6d4] text-[10px] tracking-widest uppercase font-bold">// HARDWARE_STATION</span>
            <div className="flex justify-between">
              <span>Primary Email:</span>
              <span className="text-white select-all">boubidihaitem@gmail.com</span>
            </div>
            <div className="flex justify-between">
              <span>Active Status:</span>
              <span className="text-green-400 animate-pulse">● FREELANCE_OPEN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}