import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend service
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle">
            Let's discuss your next project or just say hello!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-slide-up">
            <div className="card-surface p-8">
              <h2 className="text-2xl font-bold gradient-text mb-6">Send me a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur"
                    placeholder="What's this about?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur resize-none"
                    placeholder="Tell me about your project or just say hello!"
                  />
                </div>
                
                <button
                  type="submit"
                  className="btn-primary w-full group"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Send Message</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="animate-slide-up">
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold gradient-text mb-6">Contact Information</h2>
                
                {/* Email */}
                <a
                  href="mailto:ykkumar817@gmail.com"
                  className="card-surface p-6 flex items-center gap-4 hover:scale-105 transition-all duration-300 group"
                  aria-label="Send email"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                      <path d="M1.5 6A2.5 2.5 0 0 1 4 3.5h16A2.5 2.5 0 0 1 22.5 6v12A2.5 2.5 0 0 1 20 20.5H4A2.5 2.5 0 0 1 1.5 18V6Zm3.1-.5a1 1 0 0 0-.74 1.84L12 13.63l8.14-6.29A1 1 0 0 0 19.9 5.5H4.6Z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Email</h3>
                    <p className="text-gray-600">ykkumar817@gmail.com</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+919354261104"
                  className="card-surface p-6 flex items-center gap-4 hover:scale-105 transition-all duration-300 group"
                  aria-label="Call phone number"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                      <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.11.37 2.31.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.27.2 2.47.57 3.58a1 1 0 0 1-.24 1.01l-2.2 2.2Z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Phone</h3>
                    <p className="text-gray-600">+91 93542 61104</p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/yash-kumar-b17b4b1a4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface p-6 flex items-center gap-4 hover:scale-105 transition-all duration-300 group"
                  aria-label="Open LinkedIn profile"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM0 8h5v16H0V8Zm7.5 0H12v2.2h.06c.63-1.2 2.18-2.46 4.49-2.46C20.91 7.74 24 10 24 15.02V24h-5v-8.02c0-1.91-.03-4.36-2.66-4.36-2.66 0-3.07 2.08-3.07 4.22V24H7.5V8Z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">LinkedIn</h3>
                    <p className="text-gray-600">Connect with me</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919354261104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface p-6 flex items-center gap-4 hover:scale-105 transition-all duration-300 group"
                  aria-label="Open WhatsApp chat"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0 11.94 11.94 0 0 0 .12 11.94c0 2.1.55 4.06 1.58 5.82L0 24l6.4-1.67a11.84 11.84 0 0 0 5.66 1.45h.01c6.6 0 11.95-5.35 11.95-11.94 0-3.19-1.24-6.19-3.49-8.36ZM12.07 21.3h-.01c-1.82 0-3.6-.49-5.14-1.42l-.37-.22-3.8.99 1.01-3.7-.24-.38A9.26 9.26 0 0 1 2.8 11.94C2.8 6.89 6.99 2.7 12.06 2.7c2.45 0 4.76.95 6.5 2.68a9.16 9.16 0 0 1 2.69 6.48c0 5.06-4.2 9.45-9.18 9.45Zm5.27-6.9c-.29-.14-1.71-.84-1.98-.93-.27-.1-.47-.14-.67.14-.2.29-.77.93-.94 1.12-.17.2-.35.22-.64.08-.29-.14-1.23-.45-2.34-1.43-.87-.75-1.46-1.67-1.63-1.96-.17-.29-.02-.45.13-.59.14-.14.29-.35.43-.52.14-.17.19-.29.29-.49.1-.2.05-.37-.02-.52-.08-.14-.67-1.6-.92-2.2-.24-.57-.48-.49-.67-.5-.17 0-.37 0-.57 0-.2 0-.52.08-.79.37-.27.29-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.09c.14.2 2.1 3.19 5.08 4.47.71.31 1.27.49 1.7.63.71.23 1.35.2 1.86.12.57-.08 1.71-.7 1.95-1.38.24-.67.24-1.25.17-1.38-.07-.14-.26-.22-.55-.36Z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">WhatsApp</h3>
                    <p className="text-gray-600">Quick chat</p>
                  </div>
                </a>
              </div>

              {/* Additional Info */}
              <div className="card-surface p-6">
                <h3 className="text-xl font-bold gradient-text mb-4">Let's work together!</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  I'm always excited to take on new challenges and create amazing digital experiences. 
                  Whether you have a project in mind or just want to chat about technology, feel free to reach out!
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="skill-badge text-xs">Available for freelance</span>
                  <span className="skill-badge text-xs">Open to collaboration</span>
                  <span className="skill-badge text-xs">Quick response time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
