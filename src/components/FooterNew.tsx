import { Phone, Mail, MapPin, Facebook, Youtube, Globe } from 'lucide-react';
import logo from 'figma:asset/ea993a1c26acddc04323450456a6231877b306b4.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function FooterNew() {
  return (
    <footer className="bg-[#3B4A9E] text-white" id="contact">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info Column */}
          <div>
            <img src={logo} alt="GenLab Logo" className="h-10 brightness-0 invert mb-6" />
            <p className="text-white/90 mb-6 text-[14px] leading-relaxed">
              Đơn vị đi đầu trong lĩnh vực xét nghiệm di truyền tại Việt Nam
            </p>

            {/* TP Hà Nội */}
            <div className="mb-6">
              <h4 className="text-white mb-2 text-[15px]">TP Hà Nội</h4>
              <div className="space-y-2 text-[13px] text-white/80">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Địa chỉ: Viện nghiên cứu và xét nghiệm GenLab, 34 Thống Nhất, phường Phương Liên, TP Hà Nội</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>Hotline: 0968.589.489</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>Email: info@genlab.vn</span>
                </div>
              </div>
            </div>

            {/* TP Hồ Chí Minh */}
            <div className="mb-6">
              <h4 className="text-white mb-2 text-[15px]">TP Hồ Chí Minh</h4>
              <div className="space-y-2 text-[13px] text-white/80">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Địa chỉ: Công ty Cổ phần Phân tích Di truyền GenLab, 149 Đinh Bộ Lĩnh, phường Bình Thạnh, TP HCM</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>Hotline: 0968828245</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>Email: tpxngenlab@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Phone Button */}
            <a
              href="tel:0968828245"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-all px-4 py-2.5 rounded-full text-[14px]"
            >
              <Phone className="w-4 h-4" />
              0968828245
            </a>
          </div>

          {/* Liên kết nhanh */}
          <div>
            <h4 className="text-white mb-4 text-[16px]">Liên kết nhanh</h4>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Dịch vụ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tin tức
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Liên hệ
                </a>
              </li>
              <li>
                <a href="#register" className="hover:text-white transition-colors">
                  Đăng ký xét nghiệm
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tra cứu kết quả
                </a>
              </li>
            </ul>
          </div>

          {/* Dịch vụ */}
          <div>
            <h4 className="text-white mb-4 text-[16px]">Dịch vụ</h4>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  NIPT
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  PGT
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  ADN huyết thống
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Sàng lọc ung thư
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Vô sinh nam
                </a>
              </li>
            </ul>

            {/* Mạng xã hội */}
            <div className="mt-8">
              <h4 className="text-white mb-3 text-[16px]">Mạng xã hội</h4>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                  <Youtube className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bản đồ */}
          <div>
            <h4 className="text-white mb-4 text-[16px]">Bản đồ</h4>
            <div className="rounded-lg overflow-hidden border border-white/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1754299096126-9d69cde326c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXAlMjBsb2NhdGlvbiUyMHBpbnxlbnwxfHx8fDE3NjQxMTExODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Bản đồ GenLab"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-6 mt-8">
          <p className="text-center text-[12px] text-white/70">
            Số giấy phép: 416/2024/NQCSDTHCM. Nơi cấp: SỞ Y TẾ
          </p>
        </div>
      </div>
    </footer>
  );
}