import { MessageCircle, Droplets, FlaskConical } from 'lucide-react';

export function ProcessNew() {
  const steps = [
    {
      icon: MessageCircle,
      number: '01',
      title: 'Tư vấn & Tìm hiểu',
      description: 'Đội ngũ chuyên gia tư vấn chi tiết về xét nghiệm NIPT, giải đáp mọi thắc mắc và đưa ra lời khuyên phù hợp nhất'
    },
    {
      icon: Droplets,
      number: '02',
      title: 'Thu mẫu xét nghiệm',
      description: 'Lấy mẫu máu tĩnh mạch của mẹ tại cơ sở hoặc tại nhà, quy trình nhanh chóng chỉ trong 5-10 phút'
    },
    {
      icon: FlaskConical,
      number: '03',
      title: 'Phân tích & trả kết quả',
      description: 'Phân tích mẫu bằng công nghệ NGS tiên tiến, trả kết quả trong 7-10 ngày làm việc kèm tư vấn chi tiết'
    }
  ];

  const scrollToRegister = () => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-white" id="process">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-[#1D2F7A] mb-4">
            Hành trình từ tư vấn đến kết quả
          </h2>
          <p className="text-gray-600 text-lg">
            Quy trình 3 bước đơn giản, rõ ràng và chuyên nghiệp
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Connecting Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#6BB537] to-gray-300"></div>
                  )}
                  
                  <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center hover:border-[#6BB537] transition-all hover:shadow-xl relative z-10">
                    {/* Step Number Badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#6BB537] text-white w-10 h-10 rounded-full flex items-center justify-center text-sm">
                      {step.number}
                    </div>
                    
                    <div className="w-20 h-20 bg-gradient-to-br from-[#6BB537] to-[#5a9c2e] rounded-full flex items-center justify-center mx-auto mb-6 mt-4">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    
                    <h3 className="text-xl text-[#1D2F7A] mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button
              onClick={scrollToRegister}
              className="bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl"
            >
              Đặt lịch xét nghiệm ngay
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}