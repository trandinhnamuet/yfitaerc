
'use client'
import '../i18n.client.ts';

import Image from "next/image";
import Link from "next/link";


import CreatifyButton from "./CreatifyButton";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from 'react-i18next';


export default function Header() {
  const { t } = useTranslation();
  const navItems = [
    { name: t('nav.home'), href: "/" },
    { name: t('nav.product'), href: "/san-pham" },
    { name: t('nav.service'), href: "/dich-vu", dropdown: true },
    { name: t('nav.pricing'), href: "/bang-gia" },
    { name: t('nav.contact'), href: "/lien-he" }
  ];

  return (
  <header className="relative w-full z-[300] bg-transparent pt-6">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Image 
            src="/logo.avif" 
            alt="Logo" 
            width={120} 
            height={40}
            className="h-10 w-auto"
          />
        </div>

        {/* Navigation Menu */}
        <nav
          className="hidden px-12 md:flex items-center space-x-1 bg-[#404092] hover:bg-white rounded-2xl px-2 py-1 transition-colors duration-300 group relative z-[400]"
        >
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.name} className="relative group/dropdown">
                <button
                  className="flex items-center text-white group-hover:text-black px-6 py-3 rounded-full font-sans font-medium tracking-wide transition-all duration-300 hover:text-[#cacaca] focus:outline-none"
                  style={{ fontFamily: 'Inter, Arial, Helvetica, sans-serif', fontSize: '16px' }}
                >
                  {item.name}
                  <svg
                    className="ml-2 w-3 h-3 transition-transform duration-300 transform group-hover/dropdown:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 pointer-events-none group-hover/dropdown:pointer-events-auto min-w-[500px] z-[9999]" style={{top: '100%'}}>
                  {/* Overlay background for dropdown fade-in */}
                  <div className="inset-0 absolute bg-white rounded-2xl transition-all duration-500 ease-out opacity-0 scale-95 group-hover/dropdown:opacity-100 group-hover/dropdown:scale-100" />
                  {/* Dropdown content */}
                  <div className="relative flex gap-4 p-4 text-black transition-all duration-500 ease-out opacity-0 scale-95 group-hover/dropdown:opacity-100 group-hover/dropdown:scale-100">
                    {/* Column 1 */}
                    <div className="flex flex-col items-center w-60 h-80 relative rounded-xl overflow-hidden bg-[#f0f0f0]">
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{ backgroundImage: 'url(https://framerusercontent.com/images/psDy7s0V2hj1YU1euFrRzGa8TM.png?scale-down-to=1024&width=2160&height=1146)' }}
                      />
                      <div className="relative z-10 flex flex-col justify-between h-full w-full p-4 text-center">
                        <img src="https://framerusercontent.com/images/LUSGIizkZopR2gBxrxBrCybE3XM.png?scale-down-to=512&width=1398&height=1206" alt="Thuê tài khoản quảng cáo đa kênh" className="w-32 h-32 object-cover rounded-xl mb-2 mx-auto" />
                        <div className="flex flex-col justify-end flex-1">
                          <div className="font-semibold text-base mb-1">Thuê tài khoản quảng cáo đa kênh</div>
                          <div className="text-sm text-gray-600">Mô tả dịch vụ 1 (điền sau)</div>
                        </div>
                      </div>
                    </div>
                    {/* Column 2 */}
                    <div className="flex flex-col items-center w-60 h-80 relative rounded-xl overflow-hidden bg-[#f0f0f0]">
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{ backgroundImage: 'url(https://framerusercontent.com/images/psDy7s0V2hj1YU1euFrRzGa8TM.png?scale-down-to=1024&width=2160&height=1146)' }}
                      />
                      <div className="relative z-10 flex flex-col justify-between h-full w-full p-4 text-center">
                        <img src="https://framerusercontent.com/images/0cnV0RYRpBdHxFFx9ikfx54nfg.png?scale-down-to=512&width=552&height=416" alt="Quảng cáo đa kênh ở thị trường Việt Nam" className="w-32 h-32 object-cover rounded-xl mb-2 mx-auto" />
                        <div className="flex flex-col justify-end flex-1">
                          <div className="font-semibold text-base mb-1">Quảng cáo đa kênh ở thị trường Việt Nam</div>
                          <div className="text-sm text-gray-600">Mô tả dịch vụ 2 (điền sau)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="text-white group-hover:text-black px-6 py-3 rounded-full font-sans font-medium tracking-wide transition-all duration-300 group-hover:text-black hover:text-[#cacaca]"
                style={{ fontFamily: 'Inter, Arial, Helvetica, sans-serif', fontSize: '16px' }}
              >
                {item.name}
              </Link>
            )
          )}
        </nav>

        {/* Language Selector & CTA Button */}
        <div className="flex items-center gap-4">
          <div className="mx-2">
            <LanguageSelector />
          </div>
          <CreatifyButton text={t('nav.cta')} href="/san-pham" />
        </div>
      </div>
    </header>
  );
}