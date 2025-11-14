import React from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
} from 'react-icons/fa';

const Footer = () => (
  <footer className=" text-white pt-12 pb-6 px-6"
  style={{
    backgroundImage: "url(/footerBg.webp)"
  }}
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {/* About Column */}
      <div>
        <h4 className="font-semibold mb-4">About GetWork</h4>
        <ul className="space-y-2 text-gray-300 text-sm">
          <li><a href="#" className="hover:text-white">About Us</a></li>
          <li><a href="#" className="hover:text-white">Blogs</a></li>
          <li><a href="#" className="hover:text-white">Career</a></li>
          <li><a href="#" className="hover:text-white">FAQ's</a></li>
          <li><a href="#" className="hover:text-white">Security Policy</a></li>
          <li><a href="#" className="hover:text-white">Terms &amp; Conditions</a></li>
          <li><a href="#" className="hover:text-white">Cancellation &amp; Refund</a></li>
          <li><a href="#" className="hover:text-white">Privacy &amp; Cookie Policy</a></li>
          <li><a href="#" className="hover:text-white">Contact Us</a></li>
          <li><a href="#" className="hover:text-white">Sitemap</a></li>
        </ul>
      </div>

      {/* Jobs by Locations Column */}
      <div>
        <h4 className="font-semibold mb-4">Jobs by Locations</h4>
        <ul className="space-y-2 text-gray-300 text-sm">
          {[
            'Jobs in Delhi / NCR',
            'Jobs in Bangalore',
            'Jobs in Mumbai',
            'Jobs in Pune',
            'Jobs in Hyderabad',
            'Jobs in Jaipur',
            'Jobs in Bhopal',
            'Jobs in Ahmedabad',
            'Jobs in Chandigarh',
            'Jobs in Surat',
            'Jobs in Nagpur',
            'Jobs in Lucknow',
          ].map((text, idx) => (
            <li key={idx}><a href="#" className="hover:text-white">{text}</a></li>
          ))}
        </ul>
      </div>

      {/* Internships by Locations Column */}
      <div>
        <h4 className="font-semibold mb-4">Internships by Locations</h4>
        <ul className="space-y-2 text-gray-300 text-sm">
          {[
            'Internships in Delhi / NCR',
            'Internships in Bangalore',
            'Internships in Mumbai',
            'Internships in Pune',
            'Internships in Hyderabad',
            'Internships in Jaipur',
            'Internships in Bhopal',
            'Internships in Ahmedabad',
            'Internships in Chandigarh',
            'Internships in Surat',
            'Internships in Nagpur',
            'Internships in Lucknow',
          ].map((text, idx) => (
            <li key={idx}><a href="#" className="hover:text-white">{text}</a></li>
          ))}
        </ul>
      </div>

      {/* Contact & Social Column */}
      <div>
        <div>
          <img src='/logo.png' alt=''  className='w-44 mb-5 object-cover h-32 ' />
        </div>
        <div className="flex space-x-4 mb-6">
          <a href="#" className="hover:text-gray-300"><FaFacebookF size={20} /></a>
          <a href="#" className="hover:text-gray-300"><FaInstagram size={20} /></a>
          <a href="#" className="hover:text-gray-300"><FaTwitter size={20} /></a>
          <a href="#" className="hover:text-gray-300"><FaLinkedinIn size={20} /></a>
          <a href="#" className="hover:text-gray-300"><FaYoutube size={20} /></a>
        </div>
        <div className="flex items-center text-gray-300 mb-4">
  <FaPhoneAlt className="mr-2" />
  <a href="tel:+918851175405" className="hover:text-white">
    +91-88511 75405
  </a>
</div>

<div className="flex items-center text-gray-300 mb-6">
  <FaEnvelope className="mr-2" />
  <a href="mailto:gajananskilltech@gmail.com" className="hover:text-white">
    gajananskilltech@gmail.com
  </a>
</div>

      </div>
    </div>

    <div className="mt-12 border-t border-blue-800 pt-6 text-center text-gray-400 text-sm">
      © {new Date().getFullYear()}  Gajanan Skilltech Pvt Ltd. All rights reserved.
    </div>
  </footer>
);

export default Footer;