export default function Footer() {
  return (
    <footer className="mt-20 py-12 border-t border-white/20 bg-white/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold gradient-text mb-4">Yash Kumar</h3>
            <p className="text-gray-600 leading-relaxed">
              Frontend Developer passionate about creating beautiful, functional, and user-friendly web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="/" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300">Home</a>
              <a href="/about" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300">About</a>
              <a href="/skills" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300">Skills</a>
              <a href="/projects" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300">Projects</a>
              <a href="/contact" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300">Contact</a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Get In Touch</h4>
            <div className="space-y-2 text-gray-600">
              <p>📧 ykkumar817@gmail.com</p>
              <p>📱 +91 93542 61104</p>
              <p>📍 Ghaziabad, UP</p>
            </div>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-sm text-gray-600">
            © {new Date().getFullYear()} Yash Kumar. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a 
              href="https://github.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg"
              aria-label="GitHub Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/in/yash-kumar-b17b4b1a4" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg"
              aria-label="LinkedIn Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM0 8h5v16H0V8Zm7.5 0H12v2.2h.06c.63-1.2 2.18-2.46 4.49-2.46C20.91 7.74 24 10 24 15.02V24h-5v-8.02c0-1.91-.03-4.36-2.66-4.36-2.66 0-3.07 2.08-3.07 4.22V24H7.5V8Z"/>
              </svg>
            </a>
            <a 
              href="mailto:ykkumar817@gmail.com" 
              className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg"
              aria-label="Send Email"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M1.5 6A2.5 2.5 0 0 1 4 3.5h16A2.5 2.5 0 0 1 22.5 6v12A2.5 2.5 0 0 1 20 20.5H4A2.5 2.5 0 0 1 1.5 18V6Zm3.1-.5a1 1 0 0 0-.74 1.84L12 13.63l8.14-6.29A1 1 0 0 0 19.9 5.5H4.6Z"/>
              </svg>
            </a>
            <a 
              href="https://wa.me/919354261104" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg"
              aria-label="WhatsApp Chat"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0 11.94 11.94 0 0 0 .12 11.94c0 2.1.55 4.06 1.58 5.82L0 24l6.4-1.67a11.84 11.84 0 0 0 5.66 1.45h.01c6.6 0 11.95-5.35 11.95-11.94 0-3.19-1.24-6.19-3.49-8.36ZM12.07 21.3h-.01c-1.82 0-3.6-.49-5.14-1.42l-.37-.22-3.8.99 1.01-3.7-.24-.38A9.26 9.26 0 0 1 2.8 11.94C2.8 6.89 6.99 2.7 12.06 2.7c2.45 0 4.76.95 6.5 2.68a9.16 9.16 0 0 1 2.69 6.48c0 5.06-4.2 9.45-9.18 9.45Zm5.27-6.9c-.29-.14-1.71-.84-1.98-.93-.27-.1-.47-.14-.67.14-.2.29-.77.93-.94 1.12-.17.2-.35.22-.64.08-.29-.14-1.23-.45-2.34-1.43-.87-.75-1.46-1.67-1.63-1.96-.17-.29-.02-.45.13-.59.14-.14.29-.35.43-.52.14-.17.19-.29.29-.49.1-.2.05-.37-.02-.52-.08-.14-.67-1.6-.92-2.2-.24-.57-.48-.49-.67-.5-.17 0-.37 0-.57 0-.2 0-.52.08-.79.37-.27.29-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.09c.14.2 2.1 3.19 5.08 4.47.71.31 1.27.49 1.7.63.71.23 1.35.2 1.86.12.57-.08 1.71-.7 1.95-1.38.24-.67.24-1.25.17-1.38-.07-.14-.26-.22-.55-.36Z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
