import { ImageWithFallback } from './figma/ImageWithFallback';
import image_4a8930400fe4b8307f8683eb2499a362b1a8315f from 'figma:asset/4a8930400fe4b8307f8683eb2499a362b1a8315f.png';

export function ReasonsSection() {
  const reasons = [
    {
      number: "01",
      image: image_4a8930400fe4b8307f8683eb2499a362b1a8315f,
      title: "Giúp mẹ bầu an tâm",
      description: "Phương pháp này <strong>không gây nguy hiểm cho thai nhi</strong>, giúp mẹ vừa <strong>an toàn về sức khỏe</strong> vừa giúp mẹ vững tâm hơn, ổn định cảm xúc và tập trung chăm sóc thai kỳ một cách nhẹ nhàng, trọn vẹn"
    },
    {
      number: "02",
      image: "https://images.unsplash.com/photo-1758522482248-1849ee935729?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBjb25mbGljdCUyMHJlc29sdXRpb258ZW58MXx8fHwxNzY0MTYzNDU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Tránh những vấn đề rắc rối",
      description: "<strong>Giải quyết sớm</strong> mọi băn khoăn về huyết thống để <strong>tránh căng thẳng, mâu thuẫn hay hiểu lầm</strong> kéo dài, bảo vệ sự bình yên của gia đình ngay từ đầu và các định hướng tương lai"
    },
    {
      number: "03",
      image: "https://images.unsplash.com/photo-1758513359602-5a066bee5c3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXRoZXIlMjBob2xkaW5nJTIwYmFieXxlbnwxfHx8fDE3NjQxNjI4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Cho người cha câu trả lời rõ ràng để sống trọn trách nhiệm",
      description: "Khi mọi nghi ngờ được giải tỏa bằng <strong>kết quả chính xác</strong>, người cha có thể <strong>yên tâm dành trọn tình thương và trách nhiệm</strong> cho gia đình, không còn nặng nề hay mệt mỏi vì những lo lắng âm thầm"
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50 relative">
      {/* Decorative top wave for smooth transition */}
 
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <h2 className="text-center text-[#1D2F7A] mb-16 md:mb-20 text-3xl md:text-4xl lg:text-5xl font-bold relative pb-8 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-32 after:h-1 after:bg-gradient-to-r after:from-transparent after:via-[#6BB537] after:to-transparent">
          Xét nghiệm ADN thai nhi giúp giải quyết điều gì?
        </h2>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {reasons.map((reason, index) => {
            return (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 duration-300"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={reason.image}
                    alt={reason.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent bg-[rgba(54,118,65,0)]"></div>
                  
                  {/* Number Badge */}
                  <div className="absolute top-6 right-6 w-14 h-14 bg-[#6BB537] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-xl">{reason.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Title */}
                  <h3 className="text-[#1D2F7A] mb-4 text-2xl font-bold text-left text-[24px]">
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p 
                    className="text-gray-600 leading-relaxed text-lg"
                    dangerouslySetInnerHTML={{ __html: reason.description }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom decorative element for transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-gray-50"></div>
    </section>
  );
}