'use client';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-transparent text-white pt-50 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1 - Logo & Description */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Image 
                src="/logo.avif" 
                alt="Logo" 
                width={40} 
                height={40}
                className="h-10 w-auto"
              />
              <h3 className="text-xl font-bold">HOANG ANH AGENCY</h3>
            </div>
            <p className="text-white/80 leading-relaxed">
              {t('footer.description')}
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition">
                <span className="text-sm font-bold">TG</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition">
                <span className="text-sm font-bold">WA</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition">
                <span className="text-sm font-bold">TW</span>
              </a>
            </div>
          </div>

          {/* Column 2 - About Us & Services */}
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">{t('footer.aboutUs')}</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/70 hover:text-white transition">{t('footer.ourServices')}</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition">{t('footer.privacyPolicy')}</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition">{t('footer.perks')}</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition">{t('footer.contactUs')}</a></li>
              </ul>
            </div>
          </div>

          {/* Column 3 - Company Info & Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">{t('footer.companyName')}</h4>
            <div className="space-y-3 text-white/80">
              <p><span className="font-medium">{t('footer.phone')}:</span> [Phone number]</p>
              <p><span className="font-medium">{t('footer.email')}:</span> admin@hoanganhaency.com</p>
              <p><span className="font-medium">{t('footer.address')}:</span> [Address]</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/60">
            © 2025 Hoang Anh Agency. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}