import { Dna, Baby, TestTube2, ArrowRight } from 'lucide-react';

export function OtherServicesSection() {
  const services = [
    {
      icon: Dna,
      title: 'Xét nghiệm ADN huyết thống',
      description: 'Xác định mối quan hệ huyết thống giữa các thành viên trong gia đình với độ chính xác cao. Kết quả được bảo mật tuyệt đối.',
      color: 'from-[#6BB537] to-[#5a9c2e]'
    },
    {
      icon: Baby,
      title: 'Xét nghiệm NIPT',
      description: 'Sàng lọc các bất thường nhiễm sắc thể ở thai nhi một cách an toàn, không xâm lấn. Thực hiện sớm từ tuần thai thứ 10.',
      color: 'from-[#06b6d4] to-[#0e7490]'
    },
    {
      icon: TestTube2,
      title: 'Xét nghiệm sàng lọc trước sinh',
      description: 'Gói xét nghiệm toàn diện giúp phát hiện sớm các nguy cơ về sức khỏe của thai nhi và mẹ bầu trong suốt thai kỳ.',
      color: 'from-[#8b5cf6] to-[#6d28d9]'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white" id="pricing">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-[#1D2F7A] mb-4">
            Các dịch vụ khác
          </h2>
          <p className="text-gray-600 text-lg">
            Chúng tôi cung cấp đa dạng các dịch vụ xét nghiệm chất lượng cao
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group">
                  {/* Header with Icon */}
                  <div className={`bg-gradient-to-br ${service.color} p-8 text-white`}>
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl mb-2">{service.title}</h3>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button className="bg-white hover:bg-gray-50 text-[#6BB537] border-2 border-[#6BB537] px-8 py-4 rounded-full text-lg transition-all inline-flex items-center gap-2 hover:shadow-lg">
              Xem chi tiết dịch vụ
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}