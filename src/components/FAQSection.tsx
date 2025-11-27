import { User, ChevronDown, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      id: 1,
      question: "Tôi có thể xét nghiệm ADN thai nhi từ tuần thứ mấy?",
      answer: "Từ tuần 7 là có thể thực hiện được xét nghiệm 1 cách an toàn và chính xác tuyệt đối"
    },
    {
      id: 2,
      question: "Xét nghiệm có làm ảnh hưởng đến em bé không?",
      answer: "Không. Đây là phương án không xâm lấn, chỉ lấy khoảng 7 - 10ml máu mẹ"
    },
    {
      id: 3,
      question: "Tôi không muốn ai biết, có thể lấy mẫu tại nhà kín đáo không?",
      answer: "Có. Chúng tôi hỗ trợ lấy mẫu tận nơi, cam kết bảo mật tuyệt đối"
    },
    {
      id: 4,
      question: "Tôi chỉ có tóc/áo/đồ vật của người cha, có dùng được không?",
      answer: "Có thể. Tuy nhiên để rõ nhất chuyên viên bên tôi sẽ tư vấn loại mẫu phù hợp nhất"
    },
    {
      id: 5,
      question: "Nếu kết quả không rõ ràng thì sao?",
      answer: "Tỷ lệ này rất rất thấp. Nếu cần, chúng tôi xét nghiệm lại hoàn toàn miễn phí"
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#6BB537]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#1D2F7A]/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <HelpCircle className="w-8 h-8 text-[#6BB537]" />
            <h2 className="text-[#1D2F7A] inline-block font-bold text-[32px]">
              Những câu hỏi thường gặp
            </h2>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg text-[20px] italic">
            Về xét nghiệm ADN thai nhi không xâm lấn
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="group"
            >
              {/* Glassmorphism Card */}
              <div className="relative bg-white/70 backdrop-blur-md border border-white/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                {/* Gradient overlay on active */}
                <div className={`absolute inset-0 bg-gradient-to-r from-[#6BB537]/0 to-[#1D2F7A]/0 transition-all duration-300 ${
                  openIndex === index ? 'from-[#6BB537]/5 to-[#1D2F7A]/5' : ''
                }`}></div>

                {/* Question Header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="relative w-full flex items-center gap-4 p-6 md:p-8 text-left transition-all duration-300"
                >
                  {/* User Icon Circle */}
                  <div className={`flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === index 
                      ? 'bg-gradient-to-br from-[#6BB537] to-[#5a9e2f] shadow-lg' 
                      : 'bg-gradient-to-br from-gray-200 to-gray-300'
                  }`}>
                    <User className={`w-6 h-6 md:w-7 md:h-7 transition-colors duration-300 ${
                      openIndex === index ? 'text-white' : 'text-gray-500'
                    }`} strokeWidth={2} />
                  </div>

                  {/* Question Text */}
                  <div className="flex-1">
                    <h3 className={`transition-colors duration-300 ${
                      openIndex === index ? 'text-[#1D2F7A]' : 'text-gray-700'
                    }`}>
                      {faq.question}
                    </h3>
                  </div>

                  {/* Chevron Icon */}
                  <div className={`flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}>
                    <ChevronDown className={`w-6 h-6 transition-colors duration-300 ${
                      openIndex === index ? 'text-[#6BB537]' : 'text-gray-400'
                    }`} />
                  </div>
                </button>

                {/* Answer Content */}
                <div className={`relative overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
                    <div className="pl-16 md:pl-[72px] border-l-4 border-[#6BB537]/30 ml-6 md:ml-7">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom accent line on active */}
                <div className={`h-1 bg-gradient-to-r from-[#6BB537] to-[#1D2F7A] transition-all duration-300 ${
                  openIndex === index ? 'opacity-100' : 'opacity-0'
                }`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}