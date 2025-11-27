import { Users, TestTube, Microscope, FileCheck } from 'lucide-react';

export function ProcessStepsSection() {
  const steps = [
    {
      number: 1,
      title: "Bước 1: Tư vấn",
      description: "Tiếp nhận thông tin & giải đáp. Bạn chỉ cần gọi hotline hoặc điền form. Chuyên gia của chúng tôi sẽ tư vấn riêng từng trường hợp, giúp chọn đúng gói dịch vụ phù hợp – nhanh – kín đáo – an toàn.",
      align: "left",
      icon: Users
    },
    {
      number: 2,
      title: "Bước 2: Thu mẫu",
      description: "Lấy mẫu máu mẹ & mẫu của người cha giả định. Chúng tôi hỗ trợ lấy mẫu tận nơi 24/7, hướng dẫn chi tiết trong mọi tình huống nhạy cảm. Mẫu sẽ được niêm phong tuyệt đối trước khi chuyển vào phòng Lab.",
      align: "right",
      icon: TestTube
    },
    {
      number: 3,
      title: "Bước 3: Phân tích",
      description: "Tách chiết ADN & giải mã tại phòng Lab chuẩn quốc tế. Mẫu được phân tích độc lập bởi nhiều chuyên gia. Toàn bộ dữ liệu ADN được mã hóa, đảm bảo độ chính xác và an toàn tuyệt đối.",
      align: "left",
      icon: Microscope
    },
    {
      number: 4,
      title: "Bước 4: Trả kết quả",
      description: "Bảo mật – Nhanh chóng – Chỉ gửi cho người đăng ký. Kết quả được trả trực tiếp, qua điện thoại hoặc gửi bản cứng theo yêu cầu. Tất cả thông tin được bảo mật tuyệt đối, không chia sẻ với bất kỳ bên thứ ba nào.",
      align: "right",
      icon: FileCheck
    }
  ];

  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 
            className="text-[#6BB537] mb-4 font-bold text-[40px]"
            style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)' }}
          >
            Quy Trình Xét Nghiệm ADN Thai Nhi
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto text-[24px]">
            4 bước đơn giản, an toàn và bảo mật tuyệt đối
          </p>
        </div>

        {/* Steps Container */}
        <div className="max-w-5xl mx-auto relative">
          <div className="space-y-7 md:space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative">
                  {/* Connecting Line to Next Step */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-full left-1/2 w-0.5 h-20 bg-gradient-to-b from-[#6BB537] to-[#6BB537]/30 -translate-x-1/2 z-0"></div>
                  )}

                  {/* Step Content */}
                  <div className={`relative z-10 flex flex-col md:flex-row items-center gap-8 ${
                    step.align === 'right' ? 'md:flex-row-reverse' : ''
                  }`}>
                    {/* Text Content - Boxed */}
                    <div className={`flex-1 ${
                      step.align === 'right' ? 'md:text-right' : 'md:text-left'
                    } text-center md:text-left`}>
                      <div className="bg-white border-2 border-gray-100 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                        <h3 className="text-[#1D2F7A] mb-3 text-[24px] font-bold">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Icon Circle Badge */}
                    <div className="flex-shrink-0 relative">
                      {/* Horizontal connecting line removed */}

                      {/* Circular gradient base */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-b from-[#6BB537]/30 to-[#5a9e2f]/30 rounded-full blur-2xl"></div>
                      
                      {/* Circle with Icon */}
                      <div className="relative w-28 h-28 flex items-center justify-center">
                        <div className="w-[125px] h-[125px] bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] rounded-3xl flex flex-col items-center justify-center shadow-2xl border-4 border-white/30 backdrop-blur-sm">
                          <Icon className="w-[50px] h-[50px] text-white mb-1" strokeWidth={2} />
                          <div className="text-white text-xs uppercase tracking-wider">Bước {step.number}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <div className="inline-block bg-[#6BB537]/10 px-8 py-4 rounded-2xl">
            <p className="text-[#1D2F7A] text-lg text-[20px] font-bold">
              Quy trình <span className="text-[#6BB537] font-bold">chuyên nghiệp</span> – 
              Kết quả <span className="text-[#6BB537] font-bold">chính xác</span> – 
              Bảo mật <span className="text-[#6BB537] font-bold">tuyệt đối</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}