import { Check } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import maternalBloodstreamImage from 'figma:asset/0bada5e8ea60e60fc3d04cb51b3e08f043ab9ada.png';

export function AboutServiceSection() {
  const checklist = [
    "Không xâm lấn – Không chọc ối – Không gây đau",
    "An toàn tuyệt đối cho mẹ và bé",
    "Thực hiện từ tuần thai thứ 7 trở đi",
    "Độ chính xác lên đến 99,9999%"
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Section Label */}
            <div className="inline-block">
              <span className="text-[#6BB537] tracking-widest uppercase text-sm">
      
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[#1D2F7A] text-4xl md:text-5xl lg:text-6xl font-bold text-[64px]">
              Xét nghiệm ADN không xâm lấn là gì?
            </h1>

            {/* Paragraph */}
            <p className="text-gray-600 text-lg leading-relaxed">
              Đây là phương pháp sử dụng máu tĩnh mạch của mẹ để tách ADN tự do của thai nhi (cfDNA) và so sánh với ADN của người cha giả định.
            </p>

            {/* Checklist */}
            <div className="space-y-4 pt-4">
              {checklist.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6BB537] flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed flex-1">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative h-full min-h-[500px] md:min-h-[600px]">
            <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={maternalBloodstreamImage}
                alt="Prenatal DNA Testing"
                className="w-full h-full object-cover"
              />
              {/* Subtle overlay for better image integration */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6BB537]/5 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}