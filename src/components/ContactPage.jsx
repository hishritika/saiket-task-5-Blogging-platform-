import { useState } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 animate-fade-in flex-1">
      <div className="bg-white rounded-3xl border border-neutral-200/60 p-8 shadow-xl">
        {submitted ? (
          <div className="text-center py-8 animate-fade-in">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-neutral-800 font-serif">Message Sent Successfully!</h3>
            <p className="text-neutral-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
              Thank you for reaching out, {name}. We have received your inquiry regarding "{subject}" and will respond to you at {email} within 24 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="mt-6 px-6 py-2.5 bg-neutral-900 hover:bg-brand-purple text-white text-sm font-semibold rounded-full transition-all duration-200 cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-8 pb-4 border-b border-neutral-100">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 font-serif">
                Get in Touch
              </h2>
              <p className="text-neutral-500 text-sm mt-1">
                Have a question, feedback, or article suggestion? Drop us a line below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
                />
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Article Feedback">Article Feedback</option>
                  <option value="Partnership Ideas">Partnership Ideas</option>
                  <option value="Bug Report">Technical Bug</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Message</label>
                <textarea
                  required
                  rows="5"
                  placeholder="Tell us what's on your mind..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-brand-purple rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <div className="pt-4 border-t border-neutral-100 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 bg-neutral-900 hover:bg-brand-purple text-white font-semibold text-sm rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
