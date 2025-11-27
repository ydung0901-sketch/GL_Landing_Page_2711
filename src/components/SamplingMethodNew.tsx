import { Shield, Target, Clock } from 'lucide-react';

export function SamplingMethodNew() {
  const features = [
    {
      icon: Shield,
      title: 'Không xâm lấn',
      description: 'Chỉ cần lấy máu tĩnh mạch của mẹ, hoàn toàn không gây đau đớn hay nguy hiểm'
    },
    {
      icon: Target,
      title: 'An toàn tuyệt đối',
      description: 'Không có nguy cơ sảy thai hay nhiễm trùng như các phương pháp xâm lấn khác'
    },
    {
      icon: Clock,
      title: 'Chính xác cao',
      description: 'Độ chính xác lên đến 99.9% trong việc phát hiện các bất thường nhiễm sắc thể'
    }
  ];

  const scrollToRegister = () => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white" id="services">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl text-[#1D2F7A] mb-6">
              Phương pháp lấy mẫu đơn giản
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Quy trình lấy mẫu của chúng tôi được thiết kế để mang lại sự thoải mái tối đa 
              cho các mẹ bầu, đồng thời đảm bảo độ chính xác cao nhất cho kết quả xét nghiệm.
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex gap-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-[#6BB537] rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl text-[#1D2F7A] mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={scrollToRegister}
              className="bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl"
            >
              Đăng ký ngay
            </button>
          </div>

          {/* Right - Image */}
          <div className="order-1 lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1691935152210-35ae500d91d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBob2xkaW5nJTIwdGVzdCUyMHR1YmV8ZW58MXx8fHwxNzY0MTMyNzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Bác sĩ cầm ống nghiệm"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}