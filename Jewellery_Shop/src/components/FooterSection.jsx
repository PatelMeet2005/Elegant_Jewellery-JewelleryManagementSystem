import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaWhatsapp } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 w-full overflow-hidden px-4 md:px-10 flex flex-col md:flex-row justify-between items-start text-sm">
      {/* Left Section */}
      <div className="w-full md:w-2/3 flex flex-col gap-3 mb-8 md:mb-0">
        <img src="/images/logo/logo.png" alt="Logo" className="w-32" />
        <p className="text-gray-400">Main Street, Surat</p>
        <p className="text-gray-400">Owner: Kausil Soni</p>
        <p className="text-gray-400">+123 456 7890 | +987 654 3210</p>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-2">
          <a href="#" className="text-red-500 text-xl"><FaFacebookF /></a>
          <a href="#" className="text-red-500 text-xl"><FaTwitter /></a>
          <a href="#" className="text-red-500 text-xl"><FaYoutube /></a>
          <a href="#" className="text-red-500 text-xl"><FaInstagram /></a>
          <a href="#" className="text-green-500 text-xl"><FaWhatsapp /></a>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="w-full md:w-1/3 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-gray-300 mb-2">QUICK LINKS</h2>
        <a href="/" className="text-gray-400 hover:text-white transition">Home</a>
        <a href="/Offers" className="text-gray-400 hover:text-white transition">Offers</a>
        <a href="/about" className="text-gray-400 hover:text-white transition">About Us</a>
        <a href="/Contact" className="text-gray-400 hover:text-white transition">Contact</a>
      </div>
    </footer>
  );
}
