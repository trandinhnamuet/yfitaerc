'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface SlideData {
  title: string;
  description: string;
  image: string;
}

interface ColumnData {
  title: string;
  slides: SlideData[];
}

const adsData: ColumnData[] = [
  {
    title: "FACEBOOK ADS",
    slides: [
      {
        title: "QUẢNG CÁO TƯƠNG TÁC",
        description: "👉 Thúc đẩy lượt thích, bình luận, chia sẻ hoặc tham gia sự kiện",
        image: "/images/facebook-account/Logo Facebook.png"
      },
      {
        title: "QUẢNG CÁO TIN NHẮN",
        description: "👉 Khuyến khích khách hàng nhắn tin trực tiếp qua Messenger/WhatsApp/Instagram để được tư vấn và xác nhận đơn hàng.",
        image: "/images/facebook-account/Quảng cáo tin nhắn FB.jpg"
      },
      {
        title: "QUẢNG CÁO CHUYỂN ĐỔI",
        description: "👉 Khuyến khích khách hàng thực hiện hành động trên trang web/ứng dụng (mua hàng, điền biểu mẫu, đăng ký...).",
        image: "/images/facebook-account/Quảng cáo chuyển đổi FB.jpg"
      }
    ]
  },
  {
    title: "TIKTOK ADS",
    slides: [
      {
        title: "QUẢNG CÁO ĐẤU THẦU",
        description: "👉 Đây là một hình thức quảng cáo đặc biệt cho phép nhà quảng cáo đặt giá thầu để quảng cáo của họ xuất hiện trên TikTok, đưa sản phẩm hoặc dịch vụ của bạn đến với đông đảo người dùng TikTok, tăng nhận diện thương hiệu và thu hút khách hàng tiềm năng.",
        image: "/images/tiktok-account/Quảng cáo đấu thầu TikTok.png"
      },
      {
        title: "QUẢNG CÁO ĐẶT TRƯỚC",
        description: "👉 Đây là hình thức quảng cáo cho phép nhà quảng cáo đặt lịch quảng cáo của họ xuất hiện trên ứng dụng trong một khoảng thời gian cụ thể, quảng bá sản phẩm hoặc dịch vụ của bạn trên TikTok trong một khoảng thời gian nhất định, thu hút đông đảo người dùng và tăng cơ hội tiếp cận khách hàng.",
        image: "/images/tiktok-account/Quảng cáo đặt trước TikTok.png"
      },
      {
        title: "LOGO TIKTOK",
        description: "👉 TikTok - Nền tảng video ngắn hàng đầu thế giới với hàng tỷ người dùng hoạt động hàng ngày.",
        image: "/images/tiktok-account/Logo TikTok.jpg"
      }
    ]
  },
  {
    title: "GOOGLE ADS",
    slides: [
      {
        title: "QUẢNG CÁO TÌM KIẾM",
        description: "👉 Phù hợp cho mục đích tìm kiếm khách hàng tiềm năng trực tiếp.",
        image: "/images/google-account/Quảng cáo tìm kiếm GG.png"
      },
      {
        title: "QUẢNG CÁO HIỂN THỊ",
        description: "👉 Giúp tăng nhận diện thương hiệu và tiếp thị lại.",
        image: "/images/google-account/Logo Facebook.png"
      },
      {
        title: "QUẢNG CÁO VIDEO",
        description: "👉 Phù hợp cho việc xây dựng thương hiệu, kể chuyện và giới thiệu sản phẩm.",
        image: "/images/google-account/Quảng cáo video GG.jpg"
      },
      {
        title: "QUẢNG CÁO MUA SẮM",
        description: "👉 Tăng doanh số bán hàng trực tuyến và thúc đẩy mua hàng trực tiếp.",
        image: "/images/google-account/Quảng cáo mua sắm GG.jpg"
      },
      {
        title: "QUẢNG CÁO ỨNG DỤNG",
        description: "👉 Tăng lượt cài đặt và tương tác ứng dụng.",
        image: "/images/google-account/Quảng cáo ứng dụng GG.png"
      }
    ]
  }
];

function SlideShowColumn({ columnData }: { columnData: ColumnData }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [modalImage, setModalImage] = useState<string|null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % columnData.slides.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + columnData.slides.length) % columnData.slides.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Create array with duplicated slides for infinite scroll effect
  const extendedSlides = [...columnData.slides, ...columnData.slides];
  const slideWidth = 100 / extendedSlides.length;

  return (
  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 min-h-[500px] flex flex-col shadow-xl hover:shadow-[0_24px_80px_0_rgba(30,30,30,0.55)] relative overflow-hidden mt-30 w-full max-w-xl mx-auto transition-shadow duration-300">
      <h3 className="text-2xl font-bold text-black mb-6 text-center border-b border-black/20 pb-4">
        {columnData.title}
      </h3>

      {/* Slide container with animation */}
      <div className="flex-1 relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ 
            transform: `translateX(-${currentSlide * (100 / columnData.slides.length)}%)`,
            width: `${extendedSlides.length * 100}%`
          }}
        >
          {extendedSlides.map((slide, index) => (
            <div 
              key={`${slide.title}-${index}`} 
              className="flex flex-col items-center items-stretch justify-start space-y-4 px-2 h-full"
              style={{ width: `${slideWidth}%` }}
            >
              <div className="w-full max-w-xs aspect-square relative rounded-lg overflow-hidden self-center cursor-zoom-in group"
                onClick={() => setModalImage(slide.image)}
                title="Xem ảnh lớn"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-125"
                />
              </div>
              <h4 className="text-lg font-semibold text-black text-center">
                {slide.title}
              </h4>
              <p className="text-sm text-black/80 text-center leading-relaxed px-2">
                {slide.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide indicators */}
      <div className="flex justify-center space-x-2 mt-4">
        {columnData.slides.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-black' : 'bg-black/30'
            }`}
          />
        ))}
      </div>

      {/* Modal xem ảnh lớn */}
      {modalImage && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={() => setModalImage(null)}>
          <div className="relative max-w-2xl w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
            <button className="absolute top-2 right-2 bg-white/80 hover:bg-white text-black rounded-full w-8 h-8 flex items-center justify-center shadow transition" onClick={() => setModalImage(null)} title="Đóng">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <img src={modalImage} alt="Xem ảnh lớn" className="rounded-lg max-h-[80vh] object-contain bg-white" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdsAccountSection() {
  return (
    <section className="px-4 py-12 md:py-20">
      <div className="container mx-auto">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mx-auto">
          {adsData.map((columnData, index) => (
            <SlideShowColumn key={index} columnData={columnData} />
          ))}
        </div>
      </div>
    </section>
  );
}