import { CheckCircle2, ArrowRight } from 'lucide-react';

export function PeaceOfMindSection() {
  const benefits = [
    'Phát hiện sớm các bất thường nhiễm sắc thể thai nhi',
    'Không xâm lấn, an toàn tuyệt đối cho mẹ và bé',
    'Độ chính xác lên đến 99.9%',
    'Kết quả nhanh chóng trong 7-10 ngày'
  ];

  return (
    <section className="py-20 bg-white" id="about">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1656337426914-5e5ba162d606?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjQwNjQ2Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Máy xét nghiệm"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-3xl md:text-4xl text-[#1D2F7A] mb-6">
              Yên tâm từ những ngày đầu
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Xét nghiệm NIPT (Non-Invasive Prenatal Testing) là phương pháp tiên tiến nhất hiện nay 
              để sàng lọc các bất thường nhiễm sắc thể ở thai nhi. Chỉ với một mẫu máu nhỏ của mẹ, 
              chúng tôi có thể phân tích ADN tự do của thai nhi và đưa ra kết quả chính xác cao.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#6BB537] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-lg">{benefit}</span>
                </li>
              ))}
            </ul>

            <button className="bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 shadow-lg hover:shadow-xl">
              Tìm hiểu thêm
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}