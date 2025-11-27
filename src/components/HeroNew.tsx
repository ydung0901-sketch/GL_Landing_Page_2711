import image_6ccbba94331ce4a719a7a39eb893686af019f8f1 from 'figma:asset/6ccbba94331ce4a719a7a39eb893686af019f8f1.png';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export function HeroNew() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const scrollToRegister = () => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-white py-16 md:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#6BB537] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#6BB537] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Hero Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight text-[#1D2F7A] font-extrabold">
              XÉT NGHIỆM ADN CHO THAI NHI <br />
              <span className="text-[#6BB537] text-[40px]">Xác định danh tính cha của em bé từ tuần thai thứ 7</span>
            </h1>

            {/* Promotion Box with Countdown */}
            <div className="bg-white/60 backdrop-blur-sm border-2 border-gray-200/50 rounded-3xl p-8 mb-6 shadow-xl">
              {/* CTA Button - Moved to top */}
              <button
                onClick={scrollToRegister}
                className="bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white px-10 py-5 rounded-full text-xl transition-all inline-flex items-center gap-3 shadow-xl hover:shadow-2xl transform hover:scale-105 w-full justify-center mb-6 animate-bounce font-bold"
              >
                ĐẶT LỊCH NGAY
                <ArrowRight className="w-6 h-6" />
              </button>

              {/* Pricing */}
              <div className="text-center mb-6">
                <div className="text-gray-400 line-through text-2xl mb-2">Giá gốc: 25.000.000đ</div>
                <div className="bg-[#6BB537] text-white inline-block px-8 py-4 rounded-2xl hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl hover:animate-none"
                  style={{
                    animation: 'wiggle 1s ease-in-out infinite'
                  }}>
                  <div className="text-sm uppercase tracking-wide mb-1">Giá khuyến mãi</div>
                  <div className="text-5xl">15.900.000đ</div>
                </div>
              </div>

              {/* Promotion Details */}
              <div className="space-y-4 mb-6">
                <div className="bg-[#6BB537]/10 px-6 py-4 rounded-xl border-l-4 border-[#6BB537]">
                  <p className="text-[#1D2F7A] text-lg">
                    Giảm tới <strong className="text-[#6BB537] text-2xl">20%</strong> gói xét nghiệm NIPT
                  </p>
                </div>
                
                <div className="bg-[#6BB537]/10 px-6 py-4 rounded-xl border-l-4 border-[#6BB537]">
                  <p className="text-[#1D2F7A] text-lg">
                    <strong className="text-[#6BB537] uppercase">Miễn phí</strong> xét nghiệm 21 bệnh gen ẩn cho mẹ
                  </p>
                </div>
              </div>

              {/* Countdown Timer - Moved to bottom */}
              <div className="bg-[#6BB537] text-white px-6 py-4 rounded-2xl text-center">
                <p className="text-lg uppercase tracking-wide mb-3">ƯU ĐÃI TRONG</p>
                <div className="flex gap-3 justify-center">
                  <div className="bg-white/20 backdrop-blur-sm px-5 py-3 rounded-xl text-center min-w-[70px]">
                    <div className="text-3xl tabular-nums">{String(timeLeft.hours).padStart(2, '0')}</div>
                    <div className="text-xs mt-1 opacity-90">Giờ</div>
                  </div>
                  <div className="flex items-center text-2xl">:</div>
                  <div className="bg-white/20 backdrop-blur-sm px-5 py-3 rounded-xl text-center min-w-[70px]">
                    <div className="text-3xl tabular-nums">{String(timeLeft.minutes).padStart(2, '0')}</div>
                    <div className="text-xs mt-1 opacity-90">Phút</div>
                  </div>
                  <div className="flex items-center text-2xl">:</div>
                  <div className="bg-white/20 backdrop-blur-sm px-5 py-3 rounded-xl text-center min-w-[70px]">
                    <div className="text-3xl tabular-nums">{String(timeLeft.seconds).padStart(2, '0')}</div>
                    <div className="text-xs mt-1 opacity-90">Giây</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative">
              {/* Circular Background */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#6BB537] rounded-full opacity-20"></div>
              
              {/* Image */}
              <div className="relative z-10">
                <img
                  src={image_6ccbba94331ce4a719a7a39eb893686af019f8f1}
                  alt="Mẹ bầu lo lắng về xét nghiệm ADN"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>

              {/* Decorative Badge */}
              <div className="absolute -top-6 -right-6 bg-[#6BB537] text-white px-6 py-4 rounded-full shadow-xl z-20">
                <p className="text-sm uppercase tracking-wide font-normal font-bold">An toàn</p>
                <p className="text-2xl">100%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}