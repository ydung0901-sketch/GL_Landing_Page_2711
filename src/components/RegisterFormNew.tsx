import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

export function RegisterFormNew() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  });

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 1,
    minutes: 26,
    seconds: 0
  });

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.');
    setFormData({ name: '', phone: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-[#e8f5e9] via-white to-[#f1f8f4]" id="register">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="p-8 md:p-10">
              {/* Heading */}
              <h2 className="text-center text-[#1D2F7A] mb-8 leading-tight">
                <span className="block md:text-[32px] font-bold text-[40px]">
                  ĐỪNG BỎ LỠ <span className="text-[#6BB537]">ƯU ĐÃI</span>
                </span>
                <span className="block text-[20px] md:text-[24px] text-[#6BB537] mt-2 font-bold">
                  (CHỈ CÒN 5 SUẤT)
                </span>
              </h2>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name Input */}
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#6BB537] focus:border-transparent transition-all text-[16px]"
                    placeholder="Họ và tên"
                  />
                </div>

                {/* Phone Input */}
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#6BB537] focus:border-transparent transition-all text-[16px]"
                    placeholder="Số điện thoại"
                  />
                </div>

                {/* CTA Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white py-5 rounded-2xl transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] text-[18px] md:text-[20px] uppercase tracking-wide"
                >
                  ĐẶT LỊCH VÀ NHẬN KHUYẾN MẠI
                </button>
              </form>

              {/* Countdown Timer Section */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-center text-gray-600 text-[16px] mb-4">
                  Ưu đãi kết thúc sau:
                </p>
                
                {/* Timer Boxes */}
                <div className="grid grid-cols-4 gap-3">
                  {/* Days */}
                  <div className="bg-gradient-to-br from-[#6BB537] to-[#5a9c2e] rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-white text-[28px] md:text-[32px] mb-1">
                      {String(timeLeft.days).padStart(2, '0')}
                    </div>
                    <div className="text-white text-[12px] md:text-[14px] uppercase tracking-wide">
                      Ngày
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="bg-gradient-to-br from-[#6BB537] to-[#5a9c2e] rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-white text-[28px] md:text-[32px] mb-1">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </div>
                    <div className="text-white text-[12px] md:text-[14px] uppercase tracking-wide">
                      Giờ
                    </div>
                  </div>

                  {/* Minutes */}
                  <div className="bg-gradient-to-br from-[#6BB537] to-[#5a9c2e] rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-white text-[28px] md:text-[32px] mb-1">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </div>
                    <div className="text-white text-[12px] md:text-[14px] uppercase tracking-wide">
                      Phút
                    </div>
                  </div>

                  {/* Seconds */}
                  <div className="bg-gradient-to-br from-[#6BB537] to-[#5a9c2e] rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-white text-[28px] md:text-[32px] mb-1">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </div>
                    <div className="text-white text-[12px] md:text-[14px] uppercase tracking-wide">
                      Giây
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-6 text-center">
                <p className="text-gray-500 text-[14px] mb-2">Hoặc gọi ngay:</p>
                <a 
                  href="tel:0987654321" 
                  className="inline-flex items-center gap-2 text-[#6BB537] hover:text-[#5a9c2e] transition-colors text-[20px] md:text-[24px]"
                >
                  <Phone className="w-5 h-5" />
                  0968 828 245
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
