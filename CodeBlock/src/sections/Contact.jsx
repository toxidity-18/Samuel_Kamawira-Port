import { Mail, MapPin, Download, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-border">
      <div className="max-w-3xl mx-auto">
        {/* Ledger Kicker */}
        <div className="mb-4">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">
            04 — Contact
          </span>
        </div>

        {/* Heading */}
        <div className="flex items-start gap-4 mb-8">
          <div className="p-2.5 bg-accent/10 rounded-lg flex-shrink-0">
            <Mail className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight mb-2">
              Get In Touch
            </h2>
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              I'm actively seeking opportunities for junior software development roles and web development internships. 
              If you have a project, collaboration idea, or just want to connect, feel free to reach out.
            </p>
          </div>
        </div>

        {/* Contact Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Email */}
          <a 
            href="mailto:srkamdev@gmail.com"
            className="group bg-surface border border-border rounded-xl p-6 hover:border-accent/50 hover:shadow-sm transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wide text-secondary mb-1">Email</p>
                <p className="text-primary font-medium group-hover:text-accent transition-colors break-all">
                  srkamdev@gmail.com
                </p>
              </div>
            </div>
          </a>

          {/* Location */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-accent/10 rounded-lg">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wide text-secondary mb-1">Location</p>
                <p className="text-primary font-medium">
                  Nairobi, Kenya
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-surface border border-border rounded-xl p-6 mb-8">
          <p className="text-xs font-mono uppercase tracking-wide text-secondary mb-4">Connect with me:</p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="https://github.com/toxidity-18"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-background border border-border rounded-md hover:bg-accent/5 hover:border-accent/30 hover:text-accent transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              <span className="text-primary font-medium text-sm">GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 text-secondary" />
            </a>

            <a 
              href="https://linkedin.com/in/samuel-kamawira"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-background border border-border rounded-md hover:bg-accent/5 hover:border-accent/30 hover:text-accent transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span className="text-primary font-medium text-sm">LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5 text-secondary" />
            </a>
          </div>
        </div>

        {/* CV Download */}
        <div className="text-center pt-4 border-t border-border">
          <a 
            href="/documents/SAMUEL KAMAWIRA JUNIOR SOFTWARE DEVELOPER _ TECHNICAL SUPPORT & QA _  RESUME|CV.pdf"
            download
            className="btn-primary inline-flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download CV
          </a>
          <p className="text-xs font-mono text-secondary mt-4">
            Note: CV will be available once uploaded to the documents folder
          </p>
        </div>
      </div>
    </section>
  );
}