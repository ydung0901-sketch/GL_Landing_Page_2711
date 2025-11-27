import { TestTube2, Droplet, Scissors, User, HelpCircle } from 'lucide-react';
import babyFetus3D from "figma:asset/1d754024ac5f248660fa185565b91399e218e948.png";

export function SampleCollectionSection() {
  return (
    <section className="py-10 md:py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-white mb-4 font-bold text-[40px] inline-block bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] rounded-3xl px-12 py-6 shadow-2xl">
            HƯỚNG DẪN THU MẪU
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-6 text-[24px]">
            Quy trình lấy mẫu đơn giản, an toàn và không xâm lấn
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT SIDE CARD - Mother's Sample */}
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10 border-2 border-[#6BB537]/20 hover:shadow-2xl transition-shadow">
            <h3 className="text-[#1D2F7A] mb-8 text-center font-bold text-[28px]">
              CÁCH LẤY MẪU ADN CỦA THAI NHI
            </h3>

            {/* 3D Baby Fetus Illustration */}
            <div className="mb-8 relative">
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#6BB537]/5 to-blue-50 p-6">
                <img 
                  src={babyFetus3D}
                  alt="3D Baby Fetus"
                  className="w-full h-80 object-contain"
                />
              </div>
            </div>

            {/* Bullet Points */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  1
                </div>
                <div>
                  <h4 className="text-[#1D2F7A] font-bold mb-2 text-lg text-[20px]">
                    Lấy 10ml máu mẹ (an toàn – không chọc ối)
                  </h4>
                </div>
              </div>

              <div className="bg-[#6BB537]/5 rounded-2xl p-6 border-l-4 border-[#6BB537]">
                <p className="text-gray-700 mb-3 leading-relaxed text-[20px]">
                  ✓ Chỉ cần <span className="font-bold text-[#6BB537]">10ml máu tĩnh mạch</span> của mẹ
                </p>
                <p className="text-gray-700 leading-relaxed text-[20px]">
                  ✓ ADN thai nhi sẽ được <span className="font-bold text-[#6BB537]">tách ra từ máu mẹ</span> để đem đi phân tích
                </p>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-[#6BB537]/30">
                <p className="text-gray-800 text-center font-semibold text-[20px]">
                  An toàn tuyệt đối cho cả mẹ và bé
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE BLOCK - Father's Sample */}
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10 border-2 border-[#6BB537]/20 hover:shadow-2xl transition-shadow">
            <h3 className="text-[#1D2F7A] mb-8 text-center font-bold text-[28px]">
              CÁCH LẤY MẪU ADN CỦA NGƯỜI CHA GIẢ ĐỊNH
            </h3>

            {/* Father Image with Fade Effect and Question Mark */}
            <div className="mb-8 relative rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1759247180209-dea57a22fefc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXRoZXIlMjBzaWxob3VldHRlJTIwYW5vbnltb3VzfGVufDF8fHx8MTc2NDE1NDc5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Anonymous Father"
                className="w-full h-72 object-cover"
              />
              {/* Gradient Fade Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/95"></div>
              {/* Question Mark Icon */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-6 shadow-2xl">
                  <HelpCircle className="w-20 h-20 text-[#6BB537]" strokeWidth={2.5} />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Sample Type 1 - Blood */}
              <div className="border-b border-gray-100 pb-5 group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    1
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#1D2F7A] font-bold mb-2 cursor-pointer group-hover:text-[#6BB537] transition-colors text-[20px]">
                      Mẫu máu
                    </h4>
                    <p className="text-gray-600 leading-relaxed opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 ease-in-out">
                      Lấy một lượng nhỏ máu đầu ngón tay hoặc tĩnh mạch.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample Type 2 - Oral Swab */}
              <div className="border-b border-gray-100 pb-5 group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    2
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#1D2F7A] font-bold mb-2 cursor-pointer group-hover:text-[#6BB537] transition-colors text-[20px]">
                      Mẫu niêm mạc miệng <span className="text-[#6BB537] text-sm">(nhẹ – dễ – nhanh)</span>
                    </h4>
                    <p className="text-gray-600 leading-relaxed opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 ease-in-out">
                      Dùng tăm bông y tế chà bên trong má để thu tế bào.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample Type 3 - Hair */}
              <div className="border-b border-gray-100 pb-5 group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    3
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#1D2F7A] font-bold mb-2 cursor-pointer group-hover:text-[#6BB537] transition-colors text-[20px]">
                      Mẫu tóc có chân tóc
                    </h4>
                    <p className="text-gray-600 leading-relaxed opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 ease-in-out">
                      Chỉ cần 3–4 sợi tóc có chân để phân tích ADN.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample Type 4 - Nails */}
              <div className="border-b border-gray-100 pb-5 group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    4
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#1D2F7A] font-bold mb-2 cursor-pointer group-hover:text-[#6BB537] transition-colors text-[20px]">
                      Mẫu móng tay/chân
                    </h4>
                    <p className="text-gray-600 leading-relaxed opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 ease-in-out">
                      Cắt 2–3 mẩu nhỏ và đóng gói trong túi sạch.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample Type 5 - Special */}
              <div className="pb-5 group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    5
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#1D2F7A] font-bold mb-2 cursor-pointer group-hover:text-[#6BB537] transition-colors text-[20px]">
                      Các mẫu đặc biệt khác
                    </h4>
                    <div className="opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[200px] transition-all duration-300 ease-in-out">
                      <p className="text-gray-600 mb-3 leading-relaxed">
                        Nếu khó lấy mẫu trực tiếp, có thể dùng các vật dụng cá nhân như:
                      </p>
                      <ul className="space-y-1.5 ml-4">
                        <li className="text-gray-600">• Bàn chải đánh răng</li>
                        <li className="text-gray-600">• Đầu lọc thuốc lá</li>
                        <li className="text-gray-600">• Bã kẹo cao su</li>
                        <li className="text-gray-600">• Đồ lót</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Important Note */}
              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-5 border-l-4 border-yellow-500 mt-6">
                <p className="text-gray-800 leading-relaxed">
                  <span className="font-bold"> Lưu ý:</span> Ưu tiên loại mẫu còn ADN tốt – chuyên viên sẽ tư vấn mẫu phù hợp.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="text-center mt-12">
        </div>
      </div>
    </section>
  );
}