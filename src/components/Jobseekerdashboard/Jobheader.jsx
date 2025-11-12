import React from 'react';
import ProfileDropdown from './ProfileDropdown';

export const Logo = ({ src, alt }) => (
  <img src={src} alt={alt} className="h-8 w-auto" />
);

export const Header = () => (
  <header className="flex justify-between items-center p-4 bg-primary shadow">
    <Logo src="/logo.png" alt="Logo" />
    <ProfileDropdown />
  </header>
);
