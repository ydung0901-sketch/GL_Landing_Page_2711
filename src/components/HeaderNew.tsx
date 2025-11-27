import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/ea993a1c26acddc04323450456a6231877b306b4.png';

export function HeaderNew() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="GenLab Logo" className="h-10 md:h-12" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-[#6BB537] transition-colors"
            >
              Về chúng tôi
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-[#6BB537] transition-colors"
            >
              Dịch vụ
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="text-gray-700 hover:text-[#6BB537] transition-colors"
            >
              Quy trình
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-gray-700 hover:text-[#6BB537] transition-colors"
            >
              Bảng giá
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-[#6BB537] transition-colors"
            >
              Liên hệ
            </button>
          </nav>

          {/* CTA Button */}
          <button
            onClick={() => scrollToSection('register')}
            className="hidden lg:block bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white px-6 py-3 rounded-full transition-all shadow-lg hover:shadow-xl"
          >
            Đăng ký ngay nhận ưu đãi
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-700 p-2"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 space-y-3">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Về chúng tôi
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Dịch vụ
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Quy trình
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Bảng giá
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Liên hệ
            </button>
            <button
              onClick={() => scrollToSection('register')}
              className="block w-full bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] text-white px-4 py-3 rounded-full text-center"
            >
              Đăng ký ngay nhận ưu đãi
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}