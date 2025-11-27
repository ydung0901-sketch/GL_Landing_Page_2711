import { Play } from 'lucide-react';

export function VideoSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[#1D2F7A] mb-4">
              Nền tảng cho sự yên tâm
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Tìm hiểu thêm về công nghệ xét nghiệm NIPT tiên tiến và cách chúng tôi 
              đảm bảo độ chính xác cao nhất cho kết quả của bạn
            </p>
          </div>

          {/* Video Placeholder */}
          <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl overflow-hidden group cursor-pointer">
            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="w-20 h-20 bg-gradient-to-r from-[#6BB537] to-[#5a9c2e] rounded-full flex items-center justify-center group-hover:from-[#5a9c2e] group-hover:to-[#4a8b26] transition-all transform group-hover:scale-110 shadow-2xl">
                <Play className="w-10 h-10 text-white ml-1" fill="white" />
              </div>
            </div>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <pattern id="video-pattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="white" />
                </pattern>
                <rect width="100" height="100" fill="url(#video-pattern)" />
              </svg>
            </div>

            {/* Overlay Text */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white text-lg">
                Xem video giới thiệu về xét nghiệm NIPT
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center">
              <div className="text-4xl text-[#6BB537] mb-2">99.9%</div>
              <p className="text-gray-600">Độ chính xác</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-[#6BB537] mb-2">7-10</div>
              <p className="text-gray-600">Ngày có kết quả</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-[#6BB537] mb-2">24/7</div>
              <p className="text-gray-600">Hỗ trợ khách hàng</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}