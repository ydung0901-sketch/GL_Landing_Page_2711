import { Star, Quote, User } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Chị LTT",
      age: 28,
      rating: 5,
      feedback: "Mình thực sự cảm thấy nhẹ nhõm khi quyết định làm xét nghiệm ADN cho em bé. Không còn những ngày bồn chồn lo lắng, đứng ngồi không yên, mà giờ đã biết rõ sự thật. Thật sự an tâm, và nếu có vấn đề gì, mình biết mình còn có phương án xử lý sớm, trước khi quá muộn.",
      color: "#FF6B9D"
    },
    {
      name: "Chị NCV",
      age: 29,
      rating: 5,
      feedback: "Trước đây, mình cứ nghĩ không thể biết được cha của đứa bé khi còn mang thai hay nếu biết thì phải chọc ối rất nguy hiểm, sợ đau, sợ rủi ro. Nhưng không ngờ xét nghiệm ADN tại GenLab chỉ sau 4 ngày đã có kết quả. Chỉ cần lấy mẫu máu đơn giản, thu mẫu tận nơi, tư vấn nhiệt tình mình đã có kết quả chính xác.",
      color: "#4ECDC4"
    },
    {
      name: "Anh PQD",
      age: 40,
      rating: 5,
      feedback: "Tôi đã lo lắng rất nhiều trước khi làm xét nghiệm ADN. Nhưng xét nghiệm không xâm lấn không những có kết quả nhanh, còn rất chính xác. Kết quả đã cho tôi biết chắc chắn mình không phải là cha đứa bé, và tôi cảm thấy nhẹ nhõm vô cùng. Giờ đây tôi có thể yên tâm sống trọn vẹn với gia đình mình mà không còn lo âu gì nữa.",
      color: "#95E1D3"
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-[#f8fdf9] to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#1D2F7A] mb-4 text-[32px] md:text-[40px] font-bold">
            Feedback khách hàng
          </h2>
          <p className="text-gray-600 text-[18px] max-w-2xl mx-auto">
            Những chia sẻ chân thực từ khách hàng đã trải nghiệm dịch vụ của chúng tôi
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-[#6BB537]/10 rounded-full flex items-center justify-center">
                  <Quote className="w-6 h-6 text-[#6BB537]" />
                </div>
                
                {/* Star Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-[#FFB800] fill-[#FFB800]"
                    />
                  ))}
                </div>
              </div>

              {/* Feedback Text */}
              <p className="text-gray-700 text-[15px] leading-relaxed mb-6 italic">
                "{testimonial.feedback}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-[#6BB537]/20 flex-shrink-0"
                  style={{ backgroundColor: testimonial.color }}
                >
                  <User className="w-8 h-8 text-white" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[#1D2F7A] text-[16px]">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-500 text-[14px]">
                    {testimonial.age} tuổi
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-[16px] mb-4">
            Hơn <span className="text-[#6BB537]">10.000+ khách hàng</span> đã tin tưởng GenLab
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-2">
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center"
                  style={{ backgroundColor: testimonial.color }}
                >
                  <User className="w-5 h-5 text-white" />
                </div>
              ))}
            </div>
            <div className="flex gap-1 ml-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-[#FFB800] fill-[#FFB800]"
                />
              ))}
            </div>
            <span className="text-gray-700 ml-2">4.9/5.0</span>
          </div>
        </div>
      </div>
    </section>
  );
}