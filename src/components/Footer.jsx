const Footer = () => (
  <footer className="relative min-h-screen bg-black overflow-hidden">
    {/* Animated Background */}
    <div className="absolute inset-0">
      {/* Dynamic gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-800"></div>

      {/* Animated grid */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/2 to-transparent transform skew-y-12 animate-pulse opacity-40"></div>
    </div>

    {/* Floating particles */}
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/30 rounded-full animate-ping"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-7xl">
      {/* Hero Section */}
      <div className="text-center mb-20">
        <div className="inline-block mb-8">
          <div className="px-8 py-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-xl border border-purple-500/30 rounded-full">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold text-sm uppercase tracking-widest">Let's Connect</span>
          </div>
        </div>
        
       
        
        <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-12">
          Let's bring your ideas to life with cutting-edge technology and innovative design
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Contact Info - Left Column */}
        <div className="lg:col-span-5 space-y-8">
          {/* Location Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 group-hover:border-purple-500/50 transition-all duration-500">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  📍
                </div>
                <div>
                  <h3 className="text-white text-lg font-bold mb-1">Based in India</h3>
                  <p className="text-gray-400 text-sm">Jasidih, Deoghar (Jharkhand)</p>
                  <p className="text-gray-400 text-sm">Open to remote opportunities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links - Compact Grid */}
          <div className="space-y-4">
            <h3 className="text-white text-xl font-bold">Connect With Me</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { name: 'Facebook', href: 'https://www.facebook.com/sahilkhan.sahilkhan.336717/', icon: '📘', color: 'from-blue-600 to-blue-700' },
                { name: 'LinkedIn', href: 'https://www.linkedin.com/in/sahil-ansari-8b98b0364', icon: '💼', color: 'from-blue-500 to-blue-600' },
                { name: 'GitHub', href: 'https://github.com/Sayyid-01', icon: '🐱', color: 'from-gray-700 to-gray-800' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="group relative flex items-center space-x-3 p-3 bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-xl hover:border-purple-500/50 transition-all duration-500 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 rounded-xl transition-all duration-500"></div>
                  <div className={`w-10 h-10 bg-gradient-to-r ${social.color} rounded-lg flex items-center justify-center text-lg relative z-10 flex-shrink-0`}>
                    {social.icon}
                  </div>
                  <span className="text-white font-semibold text-base relative z-10">{social.name}</span>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Additional Info Card */}
          <div className="relative">
            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
              <h4 className="text-white font-bold mb-3">Quick Response</h4>
              <p className="text-gray-400 text-sm">I typically respond within 24 hours and love discussing new project opportunities!</p>
            </div>
          </div>
        </div>

        {/* Contact Form - Right Column */}
        <div className="lg:col-span-7 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-3xl blur-2xl"></div>
          <div className="relative bg-gray-900/90 backdrop-blur-2xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl">
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
                Start a Project
              </h3>
              <p className="text-gray-400 text-sm">Fill out the form and I'll get back to you within 24 hours</p>
            </div>
            
            <form 
              action="https://formsubmit.co/sahilksahil6205515277@gmail.com" 
              method="POST" 
              className="space-y-5"
            >
              {/* Name & Email Row */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative group">
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Your Name" 
                    required 
                    className="w-full p-3 bg-transparent border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 group-hover:border-gray-500/70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-cyan-500/0 group-focus-within:from-purple-500/10 group-focus-within:to-cyan-500/10 rounded-xl pointer-events-none transition-all duration-300"></div>
                </div>
                <div className="relative group">
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="Your Email" 
                    required 
                    className="w-full p-3 bg-transparent border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 group-hover:border-gray-500/70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-cyan-500/0 group-focus-within:from-purple-500/10 group-focus-within:to-cyan-500/10 rounded-xl pointer-events-none transition-all duration-300"></div>
                </div>
              </div>

              {/* Phone Input */}
              <div className="relative group">
                <input 
                  type="text" 
                  name="phone" 
                  placeholder="Your Phone Number (Optional)" 
                  className="w-full p-3 bg-transparent border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 group-hover:border-gray-500/70"
                />
              </div>

              {/* Message Textarea */}
              <div className="relative group">
                <textarea 
                  name="idea" 
                  rows={5} 
                  placeholder="Tell me about your project idea..."
                  className="w-full p-3 bg-transparent border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 resize-none group-hover:border-gray-500/70"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="group relative w-full p-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold text-base rounded-xl transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] active:scale-95 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative flex items-center justify-center space-x-2">
                  <span>Send Message</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
              </button>
              <div></div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom CTA - Improved Grid */}
      <div className="mt-16 pt-12 border-t border-gray-800/50">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <div className="md:col-span-2 lg:col-span-2">
            <p className="text-gray-400 text-base mb-4 md:mb-0">Ready to build something amazing together?</p>
          </div>
          <div className="md:col-span-2 lg:col-span-2 flex flex-col sm:flex-row gap-3 justify-end">
            <a 
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-semibold text-white text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]"
            >
              View My Work
            </a>
            <a 
              href="/resume.pdf"
              className="px-6 py-3 border border-gray-600 rounded-xl font-semibold text-gray-300 backdrop-blur-sm text-center transition-all duration-300 hover:border-purple-500 hover:bg-purple-500/10 hover:text-white"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Animated border */}
    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 animate-pulse"></div>
  </footer>
);

export default Footer;