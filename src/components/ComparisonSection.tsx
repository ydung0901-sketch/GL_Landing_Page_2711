import { Droplet, AlertTriangle, Clock, CheckCircle, XCircle, Award } from 'lucide-react';

export function ComparisonSection() {
  const niptFeatures = [
    {
      icon: Droplet,
      label: "Lấy mẫu",
      value: "Máu mẹ",
      positive: true
    },
    {
      icon: CheckCircle,
      label: "Nguy cơ",
      value: "Cực thấp, an toàn cho mẹ và thai nhi",
      positive: true
    },
    {
      icon: Clock,
      label: "Thời gian làm",
      value: "Nhanh, chỉ từ 4 - 10 ngày",
      positive: true
    }
  ];

  const amnioFeatures = [
    {
      icon: AlertTriangle,
      label: "Lấy mẫu",
      value: "Dịch ối thông qua kim chọc vào tử cung",
      positive: false
    },
    {
      icon: XCircle,
      label: "Nguy cơ",
      value: "Cao, nguy cơ sảy thai ~0.5-1%",
      positive: false
    },
    {
      icon: Clock,
      label: "Thời gian làm",
      value: "1-2 tuần",
      positive: false
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-[#1D2F7A] mb-4 font-bold text-[36px]">
            Vì sao ADN Không Xâm Lấn <span className="text-[#6BB537]">an toàn</span> hơn phương pháp Chọc Ối
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto italic text-[20px]">
            Hiểu rõ sự khác biệt để đưa ra quyết định tốt nhất cho sức khỏe của mẹ và bé
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {/* NIPT Column - Highlighted */}
          <div className="relative">
            {/* Recommended Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="bg-[#6BB537] text-white px-6 py-2 rounded-full shadow-lg text-sm uppercase tracking-wider font-bold">
                Được Khuyến Nghị
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-[#6BB537] pt-8">
              {/* Header */}
              <div className="bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] text-white p-8 text-center">
                <h3 className="text-2xl mb-2 font-normal font-bold text-[36px]">
                  ADN Không Xâm Lấn
                </h3>
                <p className="text-white/90 text-lg">(Cell-free DNA test)</p>
              </div>

              {/* Features */}
              <div className="p-8 space-y-6">
                {niptFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#6BB537]/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#6BB537]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 mb-1 font-bold">{feature.label}</p>
                        <p className="text-[#1D2F7A]">{feature.value}</p>
                      </div>
                    </div>
                  );
                })}

                {/* Key Benefit */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="bg-[#6BB537]/5 rounded-2xl p-6">
                    <p className="text-[#6BB537] mb-2 font-bold"> Ưu điểm nổi bật</p>
                    <p className="text-[#1D2F7A]">
                      Không đau, không nguy hiểm, dễ thực hiện
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Amniocentesis Column */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 mt-8 md:mt-0">
            {/* Header */}
            <div className="bg-gradient-to-br from-gray-600 to-gray-700 text-white p-8 text-center">
              <h3 className="text-2xl mb-2 font-bold text-[36px]">
                ADN Chọc Ối
              </h3>
              <p className="text-white/90 text-lg">(Amniocentesis)</p>
            </div>

            {/* Features */}
            <div className="p-8 space-y-6">
              {amnioFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                      feature.positive 
                        ? 'bg-gray-100' 
                        : 'bg-red-50'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        feature.positive 
                          ? 'text-gray-600' 
                          : 'text-red-500'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-1 font-bold">{feature.label}</p>
                      <p className="text-[#1D2F7A]">{feature.value}</p>
                    </div>
                  </div>
                );
              })}

              {/* Key Concern */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="bg-red-50 rounded-2xl p-6">
                  <p className="text-red-600 mb-2 font-bold">Nhược điểm</p>
                  <p className="text-[#1D2F7A]">
                    Đau, nguy hiểm, rủi ro cao cho mẹ và thai nhi
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Conclusion Highlight */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#6BB537] to-[#5a9e2f] rounded-3xl shadow-2xl p-6 md:p-8 text-center text-white">
            <CheckCircle className="w-12 h-12 mx-auto mb-4" strokeWidth={2} />
            <h3 className="text-white text-2xl md:text-3xl mb-3 font-bold text-[40px]">
              Kết luận
            </h3>
            <p className="text-white/95 text-base md:text-lg leading-relaxed mb-4">
              ADN không xâm lấn là lựa chọn an toàn, giảm rủi ro cho mẹ và bé
            </p>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-center items-center mt-6 pt-6 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">95%</div>
                <div className="text-white/90 text-sm">Là xét nghiệm chuyên gia khuyến nghị</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">99%</div>
                <div className="text-white/90 text-sm">Độ chính xác phát hiện bất thường</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">0%</div>
                <div className="text-white/90 text-sm">Nguy cơ sảy thai</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}