import { Users, Microscope, HeadphonesIcon, ShieldCheck } from 'lucide-react';
import labImage from 'figma:asset/0f8438cfaddf674053416af64772d87075705f03.png';

export function WhyChooseUsSection() {
  const uspFeatures = [
    {
      icon: Users,
      title: "Đội ngũ chuyên gia top đầu Việt Nam",
      description: "Chuyên sâu trong lĩnh vực xét nghiệm ADN, giàu kinh nghiệm và luôn cập nhật công nghệ sinh học phân tử mới nhất."
    },
    {
      icon: Microscope,
      title: "Hệ thống công nghệ tiên tiến – độ chính xác cao",
      description: "Ứng dụng máy móc hiện đại, quy trình đạt chuẩn, đảm bảo kết quả ổn định và tin cậy."
    },
    {
      icon: HeadphonesIcon,
      title: "Chuyên nghiệp & tư vấn tận tình",
      description: "Đồng hành cùng khách hàng từ bước lấy mẫu đến khi nhận kết quả, giải thích rõ ràng – thân thiện – dễ hiểu."
    },
    {
      icon: ShieldCheck,
      title: "Trả kết quả nhanh – bảo mật tuyệt đối",
      description: "Thời gian linh hoạt theo từng gói dịch vụ và hệ thống bảo mật thông tin nhiều lớp."
    }
  ];

  const scrollToRegister = () => {
    const registerSection = document.getElementById('register');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image - Full Section */}
      <div className="absolute inset-0">
        <img
          src={labImage}
          alt="Laboratory scientists working"
          className="w-full h-full object-cover"
        />
        {/* Dark Gradient Overlay for better readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D2F7A]/10 via-transparent to-black/40"></div>
      </div>

      {/* Content Grid */}
      <div className="relative grid lg:grid-cols-2 gap-0 items-stretch min-h-[700px]">
          
          {/* LEFT SIDE - Transparent to show background image */}
          <div className="relative flex items-end p-8">
            {/* Optional Badge */}
            <div className="bg-white/95 backdrop-blur-sm px-6 py-4 rounded-2xl shadow-xl">
              <p className="text-[#6BB537] text-sm font-bold uppercase tracking-wide mb-1">Chứng nhận</p>
              <p className="text-[#1D2F7A] text-2xl font-bold">ISO 15189</p>
            </div>
          </div>

          {/* RIGHT SIDE - Frosted Glass Overlay with Content */}
          <div className="relative">
            {/* Glassmorphism Background */}
            <div className="absolute inset-0 bg-white/90 backdrop-blur-md"></div>
            
            {/* Content */}
            <div className="relative px-6 md:px-12 lg:px-16 py-12 lg:py-16 flex flex-col justify-center h-full">
              
              {/* Title Block */}
              <div className="mb-12">
                <h2 className="md:text-4xl lg:text-5xl text-[#1D2F7A] mb-6 leading-tight text-[32px] font-normal italic font-bold">
                  GenLab mang đến dịch vụ xét nghiệm ADN uy tín với đội ngũ chuyên gia hàng đầu, công nghệ hiện đại và quy trình chăm sóc khách hàng tận tâm
                </h2>
              </div>

              {/* USP Grid - 2x2 */}
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                {uspFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div 
                      key={index}
                      className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-[#6BB537]/30"
                    >
                      {/* Icon */}
                      <div className="w-14 h-14 bg-gradient-to-br from-[#6BB537]/10 to-[#6BB537]/5 rounded-xl flex items-center justify-center mb-4">
                        <Icon className="w-7 h-7 text-[#6BB537]" strokeWidth={2} />
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-[#1D2F7A] text-lg font-bold mb-3 leading-snug">
                        {feature.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Optional CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={scrollToRegister}
                  className="bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl font-bold"
                >
                  Đăng ký ngay
                </button>
                <button
                  className="bg-white text-[#1D2F7A] px-8 py-4 rounded-full transition-all shadow-md hover:shadow-lg font-bold border-2 border-[#1D2F7A] hover:bg-[#1D2F7A] hover:text-white"
                >
                  Tìm hiểu thêm
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>
  );
}