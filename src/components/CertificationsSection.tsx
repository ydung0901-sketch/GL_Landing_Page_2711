import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Shield, CheckCircle, X, ZoomIn } from 'lucide-react';
import { useState } from 'react';

export function CertificationsSection() {
  const [selectedImage, setSelectedImage] = useState<{ image: string; title: string } | null>(null);

  const certifications = [
    {
      id: 1,
      title: "Giấy phép hoạt động",
      image: "https://images.unsplash.com/photo-1533545587081-bbdccaab0c33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY2VydGlmaWNhdGUlMjBkb2N1bWVudHxlbnwxfHx8fDE3NjQxMzE5MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Cấp bởi Bộ Y Tế"
    },
    {
      id: 2,
      title: "Chứng nhận ISO 15189",
      image: "https://images.unsplash.com/photo-1618053448748-b7251851d014?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJvcmF0b3J5JTIwY2VydGlmaWNhdGlvbnxlbnwxfHx8fDE3NjQxNTkyMTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Phòng lab chuẩn quốc tế"
    },
    {
      id: 3,
      title: "Kết quả mẫu NIPT",
      image: "https://images.unsplash.com/photo-1576669801775-ff43c5ab079d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVzdCUyMHJlc3VsdHN8ZW58MXx8fHwxNzY0MTI1MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Báo cáo chi tiết chuyên nghiệp"
    },
    {
      id: 4,
      title: "Chứng nhận CAP",
      image: "https://images.unsplash.com/photo-1722235623200-59966a71af50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwYWNjcmVkaXRhdGlvbnxlbnwxfHx8fDE3NjQxNTkyMTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Đạt chuẩn chất lượng quốc tế"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#6BB537]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1D2F7A]/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-[#6BB537]" />
            <h2 className="text-[#1D2F7A] inline-block text-[64px] font-bold">
              Giấy Phép & Chứng Nhận
            </h2>
            <Award className="w-8 h-8 text-[#6BB537]" />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Đạt chuẩn quốc tế, được Bộ Y Tế công nhận và chứng nhận bởi các tổ chức uy tín hàng đầu
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="group relative"
            >
              {/* Glassmorphism Card */}
              <div className="relative h-full bg-white/70 backdrop-blur-md border border-white/50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden p-6">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6BB537]/0 to-[#1D2F7A]/0 group-hover:from-[#6BB537]/5 group-hover:to-[#1D2F7A]/5 transition-all duration-300 rounded-3xl"></div>
                
                {/* Image Container with rounded style */}
                <div 
                  className="relative mb-5 rounded-2xl overflow-hidden aspect-[3/4] shadow-lg cursor-pointer group/image"
                  onClick={() => setSelectedImage({ image: cert.image, title: cert.title })}
                >
                  <ImageWithFallback
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover/image:from-black/40 transition-all duration-300"></div>
                  
                  {/* Zoom icon on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl">
                      <ZoomIn className="w-8 h-8 text-[#6BB537]" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-[#6BB537] flex-shrink-0" />
                    <h3 className="text-[#1D2F7A] text-[16px] font-bold">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {cert.description}
                  </p>
                </div>

                {/* Shine effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-[#6BB537] to-[#1D2F7A] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom Info Banner */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-[#6BB537]/10 via-white to-[#1D2F7A]/10 backdrop-blur-sm border border-white/50 px-10 py-5 rounded-2xl shadow-lg">
            <p className="text-[#1D2F7A] text-[20px] font-bold">
              <span className="text-[#6BB537] font-bold">100%</span> tuân thủ quy chuẩn kỹ thuật quốc gia • 
              <span className="text-[#6BB537] font-bold mx-2">Bảo mật</span> tuyệt đối • 
              <span className="text-[#6BB537] font-bold mx-2">Uy tín</span> hàng đầu
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 md:top-8 md:right-8 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-3 transition-all duration-300 group z-10"
          >
            <X className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:rotate-90 transition-transform duration-300" />
          </button>

          {/* Image title */}
          <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl">
            <h3 className="text-white">{selectedImage.title}</h3>
          </div>

          {/* Image container */}
          <div 
            className="relative max-w-5xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-3xl shadow-2xl"
            />
          </div>

          {/* Instruction text */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            Click vào nền để đóng
          </div>
        </div>
      )}
    </section>
  );
}