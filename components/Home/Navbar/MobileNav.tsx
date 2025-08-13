import { navLinks } from '@/constant/constant';
import React from 'react';
import Link from 'next/link';
import { CgClose } from 'react-icons/cg';

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

const MobileNav = ({ closeNav, showNav }: Props) => {
  // Tailwind class for sliding in/out
  const navOpenClass = showNav ? 'translate-x-0' : '-translate-x-full';
  
  return (
    <div>
      {/* Overlay */}
      {showNav && (
        <div
          onClick={closeNav}
          className="overlay fixed inset-0 z-[1000] bg-black bg-opacity-50"
        ></div>
      )}
      
      {/* Mobile nav */}
      <div
        className={`mob-nav-links fixed top-0 left-0 h-screen w-[80%] sm:w-[60%] bg-[#2a2929]
          flex flex-col justify-center space-y-16 z-[1006] transform transition-transform duration-500 ${navOpenClass}`}
      >
        {navLinks.map((link) => (
          <Link key={link.id} href={link.url}>
            <p className="mobile-nav-link text-white w-fit text-[20px] ml-12">
              {link.label}
            </p>
          </Link>
        ))}
        
        {/* Close button */}
        <CgClose
          onClick={closeNav}
          className="absolute top-[1.3rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6 text-white cursor-pointer"
        />
      </div>
    </div>
  );
};

export default MobileNav;