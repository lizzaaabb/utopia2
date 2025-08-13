"use client"
import { navLinks } from '@/constant/constant';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiBars3BottomRight } from 'react-icons/hi2';

type Props = {
  openNav: () => void;
}

const Nav = ({ openNav }: Props) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`navbar-container fixed w-full z-50 ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-items">
        <div className="logo">
          <img src="/logo2.png" alt="Logo" className='logo-image' />
        </div>
        <div className="navlinks hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link href={link.url} key={link.id}>
              <p className='link'>{link.label}</p>
            </Link>
          ))}
        </div>
        <div className="buttons flex items-center space-x-4">
          <button className='btn'>Book Now</button>
        </div>
        <HiBars3BottomRight
          onClick={openNav}
          className='w-9 h-9 cursor-pointer text-white lg:hidden'
        />
      </div>
    </div>
  );
}

export default Nav;