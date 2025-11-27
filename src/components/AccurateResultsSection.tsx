import { CheckCircle2, Shield, Award } from 'lucide-react';

export function AccurateResultsSection() {
  const scrollToRegister = () => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[#1D2F7A] mb-4">
              Kết quả chính xác cao
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Phiếu kết quả được trình bày rõ ràng, dễ hiểu kèm theo giải thích chi tiết 
              và tư vấn từ đội ngũ chuyên gia
            </p>
          </div>

          {/* Result Mockup */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-gray-200 mb-8">
            <div className="bg-[#6BB537] text-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl mb-1">Kết quả xét nghiệm NIPT</h3>
                  <p className="text-green-100">Non-Invasive Prenatal Testing</p>
                </div>
                <Award className="w-12 h-12 opacity-80" />
              </div>
            </div>

            <div className="p-8">
              <img
                src="https://images.unsplash.com/photo-1758691462814-485c3672e447?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcmVwb3J0JTIwZG9jdW1lbnR8ZW58MXx8fHwxNzY0MDY4ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Phiếu kết quả xét nghiệm"
                className="w-full rounded-lg"
              />

              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-[#6BB537] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-[#1D2F7A] mb-1">Độ chính xác cao</p>
                    <p className="text-xs text-gray-600">Lên đến 99.9%</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                  <Shield className="w-6 h-6 text-[#6BB537] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-[#1D2F7A] mb-1">Bảo mật tuyệt đối</p>
                    <p className="text-xs text-gray-600">Thông tin được mã hóa</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                  <Award className="w-6 h-6 text-[#6BB537] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-[#1D2F7A] mb-1">Chuẩn quốc tế</p>
                    <p className="text-xs text-gray-600">Được chứng nhận</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={scrollToRegister}
              className="bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] hover:from-[#5a9c2e] hover:to-[#4a8b26] text-white px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl"
            >
              Đăng ký xét nghiệm ngay
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}