'use client'

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface WhyChooseCard {
  id: number;
  title: string;
  description: string;
  backgroundImage: string;
  icon: React.ReactNode;
}

const whyChooseData: WhyChooseCard[] = [
  {
    id: 1,
    title: "TÀI KHOẢN KHỎE VÀ ỔN ĐỊNH",
    description: "Tài khoản có lịch sử chi tiêu và có thể chạy quảng cáo cho tất cả các sản phẩm vi phạm chính sách.",
    backgroundImage: "/why-choose-us/1.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    id: 2,
    title: "SCALE NGÂN SÁCH KHÔNG GIỚI HẠN",
    description: "Chúng tôi cung cấp chi tiêu quảng cáo không giới hạn với các tài khoản đại lý Facebook, giúp bạn đạt đến tầm cao mới mà không gặp phải giới hạn ngân sách hoặc giới hạn tài khoản.",
    backgroundImage: "/why-choose-us/2.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    )
  },
  {
    id: 3,
    title: "CHẠY QUẢNG CÁO W/G HOẶC BLACKHAT",
    description: "Cho dù bạn hoạt động trong lĩnh vực tiền điện tử, tài chính, người lớn, CBD, cờ bạc hay các ngành nghề chuyên biệt khác, tài khoản quảng cáo Facebook lâu năm của chúng tôi đều cung cấp hỗ trợ phù hợp để giúp bạn chạy quảng cáo một cách hiệu quả.",
    backgroundImage: "/why-choose-us/1.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    )
  },
  {
    id: 4,
    title: "QUẢNG CÁO ĐƯỢC DUYỆT TRONG VÀI GIÂY",
    description: "Với quyền truy cập trực tiếp vào các tài khoản đại lý quảng cáo cao cấp, chiến dịch của bạn sẽ được phê duyệt nhanh hơn và bắt đầu chạy mà không bị chậm trễ hay gặp sự cố.",
    backgroundImage: "/why-choose-us/2.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    id: 5,
    title: "KHÔNG BAO GIỜ MẤT DỮ LIỆU PIXEL",
    description: "Chúng tôi sẽ giúp bạn thiết lập cấu trúc tài khoản an toàn để bạn có thể chạy quảng cáo mà không lo mất dữ liệu pixel hoặc phân tích mãi mãi.",
    backgroundImage: "/why-choose-us/1.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
  {
    id: 6,
    title: "NẠP TIỀN TỨC THÌ",
    description: "Đảm bảo chiến dịch của bạn không bao giờ bị gián đoạn với dịch vụ nạp tiền tức thì của chúng tôi. Tài khoản đại lý Facebook cho thuê của chúng tôi có sẵn 24/7 và dịch vụ này đảm bảo bạn luôn có tiền Cần thiết.",
    backgroundImage: "/why-choose-us/2.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: 7,
    title: "HỖ TRỢ CHUYÊN NGHIỆP 24/7",
    description: "Đội ngũ kỹ thuật viên giàu kinh nghiệm tại ADORA luôn sẵn sàng tư vấn và giải quyết mọi vấn đề nhanh chóng.",
    backgroundImage: "/why-choose-us/1.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    )
  },
  {
    id: 8,
    title: "PHƯƠNG THỨC THANH TOÁN LINH HOẠT",
    description: "Chấp nhận thanh toán qua USDT, Bitcoin, ETH và Pingpong.",
    backgroundImage: "/why-choose-us/2.jpg",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    )
  }
];

interface WhyChooseCardProps {
  card: WhyChooseCard;
  onArrowClick: () => void;
  index: number;
  isVisible: boolean;
}

function WhyChooseCard({ card, onArrowClick, index, isVisible }: WhyChooseCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Calculate initial position based on card index
  const getInitialPosition = () => {
    const positions = [
      { x: 0, y: -50 },     // Card 1: Move down (từ trên xuống)
      { x: 0, y: 50 },      // Card 3: Move up (từ dưới lên)
      { x: 0, y: -50 },     // Card 2: Move down (từ trên xuống)
      { x: -50, y: 0 },     // Card 4: Move right
      { x: 50, y: 0 },      // Card 5: Move left
      { x: 0, y: 50 },      // Card 6: Move up (từ dưới lên)
      { x: 0, y: -50 },     // Card 7: Move down (từ trên xuống)
      { x: 0, y: 50 },      // Card 8: Move up (từ dưới lên)
    ];
    return positions[index] || { x: 0, y: 0 };
  };

  const initialPos = getInitialPosition();

  return (
    <div 
      className="relative group h-68 rounded-xl border border-gray-200 overflow-hidden transition-all duration-1000 ease-out cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
        style={{
          background: [
            'linear-gradient(135deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)', // Card 1: top-left to bottom-right
            'linear-gradient(225deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)', // Card 2: bottom-left to top-right
            'linear-gradient(45deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)',  // Card 3: top-right to bottom-left
            'linear-gradient(315deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)', // Card 4: bottom-right to top-left
            'linear-gradient(120deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)', // Card 5: custom diagonal
            'linear-gradient(300deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)', // Card 6: custom diagonal
            'linear-gradient(60deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)',  // Card 7: custom diagonal
            'linear-gradient(240deg, #e67e22 0%, #d35400 35%, #13117f 70%, #13117f 100%)', // Card 8: custom diagonal
          ][index],
        transform: isVisible 
          ? 'translate(0px, 0px) scale(1) rotate(0deg)' 
          : `translate(${initialPos.x}px, ${initialPos.y}px) scale(1) rotate(0deg)`,
        opacity: isVisible ? 1 : 0,
      }}
    >
      {/* Background Image - No Animation */}
      <div 
        className={`absolute inset-0 transition-all duration-700 ease-in-out ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        style={{
          backgroundImage: `linear-gradient(rgba(10,12,30,0.7),rgba(10,12,30,0.7)), url(${card.backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Overlay */}
      <div className={`absolute inset-0 transition-all duration-500 pointer-events-none ${
        isHovered ? 'bg-gradient-to-t from-black/30 via-transparent to-black/10' : 'bg-transparent'
      }`} />
      
      {/* Arrow Button - Top Right */}
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onArrowClick();
          }}
          className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 flex items-center justify-center group-hover:bg-blue-500 hover:!bg-blue-600"
        >
          <svg 
            className="w-5 h-5 text-white transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7H7" />
          </svg>
        </button>
      </div>
      
      {/* Content - Bottom Aligned */}
      <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
        <div className="mb-4 text-white opacity-90">
          {card.icon}
        </div>
        <div>
            <h3 className="text-2xl font-bold mb-3 leading-tight font-['Bebas_Neue','Arial_Narrow',sans-serif] tracking-wide uppercase">
            {card.title}
          </h3>
          <p className="text-sm leading-relaxed opacity-90">
            {card.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function WhyChooseUsSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check if section is in the middle of viewport (between 20% and 80% of screen)
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      const viewportMiddle = windowHeight / 2;
      
      // Section is visible when it's center is near viewport center
      const sectionCenter = sectionTop + rect.height / 2;
      const distanceFromCenter = Math.abs(sectionCenter - viewportMiddle);
      const threshold = windowHeight * 0.3; // 30% of viewport height
      
      setIsVisible(distanceFromCenter < threshold);
    };

    // Initial check
    handleScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleArrowClick = () => {
    router.push('/bang-gia');
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 bg-transparent relative overflow-hidden"
      style={{
        backgroundImage: 'url(/background-mid.avif)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 
            className="text-4xl font-bold text-gray-900 mb-4 transition-all duration-1000 ease-out"
            style={{
              transform: isVisible ? 'translateY(0px) opacity(1)' : 'translateY(-50px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            Vì sao nên chọn Hoang Anh Agency
          </h2>
          <div 
            className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full transition-all duration-1000 ease-out delay-300"
            style={{
              transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
              opacity: isVisible ? 1 : 0,
            }}
          ></div>
        </div>

        {/* Cards Grid */}
        <div className="space-y-8">
          {/* First Row - 3 cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {whyChooseData.slice(0, 3).map((card, cardIndex) => (
              <WhyChooseCard 
                key={card.id} 
                card={card} 
                onArrowClick={handleArrowClick}
                index={cardIndex}
                isVisible={isVisible}
              />
            ))}
          </div>

          {/* Second Row - 2 cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {whyChooseData.slice(3, 5).map((card, cardIndex) => (
              <WhyChooseCard 
                key={card.id} 
                card={card} 
                onArrowClick={handleArrowClick}
                index={cardIndex + 3}
                isVisible={isVisible}
              />
            ))}
          </div>

          {/* Third Row - 3 cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {whyChooseData.slice(5, 8).map((card, cardIndex) => (
              <WhyChooseCard 
                key={card.id} 
                card={card} 
                onArrowClick={handleArrowClick}
                index={cardIndex + 5}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
