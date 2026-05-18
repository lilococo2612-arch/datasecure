import { Shield, Lock, FileCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-footerbackground mt-auto">
      <div className="max-w-[120rem] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-accentmintgreen" />
              <span className="font-heading text-lg font-bold text-white uppercase tracking-wider">
                SecureData
              </span>
            </div>
            <p className="font-paragraph text-sm text-white/80 leading-relaxed">
              Advanced PII detection and de-identification for organizations requiring automated privacy protection and data security.
            </p>
          </div>
          
          <div>
            <h3 className="font-heading text-base font-bold text-white uppercase tracking-wider mb-4">
              Features
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-accentmintgreen" />
                <span className="font-paragraph text-sm text-white/80">Automated Detection</span>
              </li>
              <li className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-accentmintgreen" />
                <span className="font-paragraph text-sm text-white/80">Data Masking</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-accentmintgreen" />
                <span className="font-paragraph text-sm text-white/80">Secure Processing</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-heading text-base font-bold text-white uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-paragraph text-sm text-white/80 hover:text-accentmintgreen transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="font-paragraph text-sm text-white/80 hover:text-accentmintgreen transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="font-paragraph text-sm text-white/80 hover:text-accentmintgreen transition-colors">
                  Data Protection
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8">
          <p className="font-paragraph text-sm text-white/60 text-center">
            © {new Date().getFullYear()} SecureData. All rights reserved. Protecting your sensitive information with advanced technology.
          </p>
        </div>
      </div>
    </footer>
  );
}
