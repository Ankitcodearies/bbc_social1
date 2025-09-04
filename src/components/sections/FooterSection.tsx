import React from "react";
// import { Separator } from "@/src/components/ui/separator";
import { Separator } from "@/components/ui/separator"
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon } from "lucide-react";

export const FooterSection = (): JSX.Element => {
  // Navigation links data
  const navLinks = [
    { title: "About Us", href: "#" },
    { title: "Terms of Services", href: "#" },
    { title: "Privacy Policy", href: "#" },
    { title: "Contact", href: "#" },
  ];

  return (
    <footer className="w-full py-6 md:py-10 bg-gradient-to-r from-[#6c3b9f] to-[#9c5cb1] mt-8 md:mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          {/* Logo and tagline */}
          <div className="flex flex-col items-center md:items-start mb-6 md:mb-0">
            <div className="flex items-center gap-1 md:gap-[3px]">
              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#6c3b9f] font-bold text-sm">B</span>
              </div>
              <div className="inline-flex items-center justify-center p-1 md:p-2.5">
                <div className="font-['Sofia_Sans',sans-serif] font-bold text-white text-lg md:text-2xl">
                  BBC Social Sissy
                </div>
              </div>
            </div>
            <div className="mt-[-5px] md:mt-[-11px] font-['Sofia_Sans',sans-serif] font-normal text-[#f6eeff] text-xs md:text-sm text-center md:text-left">
              Connect.Share.Embrace
            </div>
          </div>

          {/* Navigation links */}
          <nav className="flex flex-wrap gap-1 md:gap-1.5 justify-center md:justify-start">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="inline-flex items-center justify-center p-1.5 md:p-2.5 hover:text-white transition-colors"
              >
                <div className="font-['Poppins',sans-serif] font-medium text-[#f6eeff] text-sm md:text-base leading-6 whitespace-nowrap">
                  {link.title}
                </div>
              </a>
            ))}
          </nav>
        </div>

        {/* Separator line */}
        <Separator className="my-4 md:my-8 bg-[#f6eeff] opacity-30" />

        {/* Bottom section with copyright and social icons */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="font-['Poppins',sans-serif] font-normal text-[#f6eeff] text-xs md:text-sm leading-5 mb-4 md:mb-0 text-center md:text-left">
            © 2025 BBC Sissy Social. All rights reserved.
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <FacebookIcon className="w-4 h-4 md:w-5 md:h-5 text-[#f6eeff] hover:text-white cursor-pointer transition-colors" />
            <TwitterIcon className="w-4 h-4 md:w-5 md:h-5 text-[#f6eeff] hover:text-white cursor-pointer transition-colors" />
            <InstagramIcon className="w-4 h-4 md:w-5 md:h-5 text-[#f6eeff] hover:text-white cursor-pointer transition-colors" />
            <LinkedinIcon className="w-4 h-4 md:w-5 md:h-5 text-[#f6eeff] hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

