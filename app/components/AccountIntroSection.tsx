'use client';
import React, { useState } from 'react';
import CreatifyButton from './CreatifyButton';

interface AccountCardProps {
  icon: string;
  title: string;
  description: string;
  imagePosition: 'left' | 'right';
  backgroundImage: string;
  backgroundPosition?: string;
  backgroundTransform?: string;
  backgroundZoom?: string;
  backgroundZoomHover?: string; // New: custom zoom on hover
  iconType: string;
}

const renderIcon = (iconType: string) => {
  const iconStyles = "w-8 h-8 fill-white"; // Ensure icons have white fill
  switch (iconType) {
    case 'facebook':
      return (
        <svg className={iconStyles} viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      );
    case 'tiktok':
      return (
        <svg className={iconStyles} viewBox="0 0 24 24">
          <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17c1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97c-.57-.26-1.1-.59-1.62-.93c-.01 2.92.01 5.84-.02 8.75c-.08 1.4-.54 2.79-1.35 3.94c-1.31 1.92-3.58 3.17-5.91 3.21c-1.43.08-2.86-.31-4.08-1.03c-2.02-1.19-3.44-3.37-3.65-5.71c-.02-.5-.03-1-.01-1.49c.18-1.9 1.12-3.72 2.58-4.96c1.66-1.44 3.98-2.13 6.15-1.72c.02 1.48-.04 2.96-.04 4.44c-.99-.32-2.15-.23-3.02.37c-.63.41-1.11 1.04-1.36 1.75c-.21.51-.15 1.07-.14 1.61c.24 1.64 1.82 3.02 3.5 2.87c1.12-.01 2.19-.66 2.77-1.61c.19-.33.4-.67.41-1.06c.1-1.79.06-3.57.07-5.36c.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      );
    case 'google':
      return (
        <svg className={iconStyles} viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      );
    case 'software':
      return (
        <svg className={iconStyles} viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    default:
      return <span className="text-2xl text-white">{iconType}</span>;
  }
};

const AccountCard = ({ icon, title, description, imagePosition, backgroundImage, backgroundPosition, backgroundTransform, backgroundZoom, backgroundZoomHover, iconType }: AccountCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const zoom = isHovered
    ? (backgroundZoomHover || backgroundZoom || '100%')
    : (backgroundZoom || '120%');
  return (
    <div 
      className="relative overflow-hidden rounded-3xl p-8 mb-12 shadow-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.12)] hover:shadow-[0_12px_48px_0_rgba(0,0,0,0.18)] transition-all duration-500 group bg-transparent mx-auto max-w-7xl"
      style={{
        background: 'none',
        height: '545px',
        minHeight: '545px',
        maxHeight: '545px',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background layer only for background image, can be flipped */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: zoom,
          backgroundPosition: backgroundPosition || 'center',
          backgroundRepeat: 'no-repeat',
          transform: backgroundTransform || undefined,
          transition: 'background-size 0.5s cubic-bezier(0.4,0,0.2,1), transform 0.5s cubic-bezier(0.4,0,0.2,1)',
        }}
      />
      {/* Content Section */}
      <div className={`flex flex-col lg:flex-row items-center gap-8 relative z-10 ${imagePosition === 'right' ? 'lg:flex-row-reverse' : ''} h-full justify-center`}>
        {/* Image Section */}
        <div className="flex-1 lg:max-w-md">
          <div className="aspect-video bg-white/90 backdrop-blur-sm rounded-2xl border-2 border-gray-300 flex items-center justify-center text-gray-600 text-center p-6">
            <p className="text-lg font-medium">
              [Sẽ update ảnh với hiệu ứng sớm]
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 text-black">
          {/* Icon */}
          <div className="mb-6">
            <div className="w-16 h-16 bg-[#573cff] backdrop-blur-sm rounded-2xl flex items-center justify-center border border-gray-200">
              {renderIcon(iconType)}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight text-black">
            {title}
          </h3>

          {/* Description */}
          <p className="text-lg lg:text-xl leading-relaxed mb-8 text-gray-800">
            {description}
          </p>

          {/* Button */}
          <div className="flex justify-start">
            <CreatifyButton 
              text={`Mua ngay ${title}`}
              href="/san-pham"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const accountData = [
  {
    icon: "📘",
    title: "TÀI KHOẢN FACEBOOK",
    description: "Tài Khoản Qc Facebook của chúng tôi được xây dựng dành riêng cho những nhà quảng cáo chuyên nghiệp, cần sự ổn định, khả năng mở rộng và hiệu quả. Từ những tài khoản đã xác minh, pre-warm sẵn đến hỗ trợ triển khai chiến dịch, chúng tôi cung cấp mọi thứ bạn cần để triển khai và mở rộng quảng cáo mà không bị gián đoạn. Cho dù bạn đang gặp khó khăn vì bị từ chối hay đang mở rộng quy mô mạnh mẽ, tài khoản chống cấm của chúng tôi sẽ giúp chiến dịch của bạn vận hành trơn tru 24/7.",
    imagePosition: 'left' as const,
    backgroundImage: "/home-account-card/1.avif",
    backgroundPosition: '-300px -300px',
    backgroundTransform: 'scaleX(-1)', // Example: flip horizontally
    backgroundZoom: '140%', // Example: custom zoom
    backgroundZoomHover: '170%', // New
    iconType: "facebook"
  },
  {
    icon: "🎵",
    title: "TÀI KHOẢN TIKTOK",
    description: "Truy cập ngay vào Tài khoản QC TikTok chất lượng cao để scale. Tài khoản của chúng tôi đã được xác minh trước, tuân thủ đầy đủ quy định và lý tưởng cho các nhà quảng cáo muốn chạy các chiến dịch mạnh mẽ mà không bị gián đoạn. Cho dù bạn đang phải đối mặt với lệnh cấm, CPM cao hay phạm vi tiếp cận hạn chế, tài khoản agency của chúng tôi sẽ giúp bạn scale mạnh tay, giữ camp luôn on và tối đa hóa ROAS.",
    imagePosition: 'right' as const,
    backgroundImage: "/home-account-card/2.avif",
    backgroundPosition: '-100px -200px',
    backgroundTransform: undefined,
    backgroundZoom: '150%',
    backgroundZoomHover: '125%', // New
    iconType: "tiktok"
  },
  {
    icon: "🔍",
    title: "TÀI KHOẢN GOOGLE",
    description: "Sở hữu ngay Tài khoản QC Google khỏe đã được phê duyệt trước, đã qua sử dụng và sẵn sàng mở rộng quy mô. Rất phù hợp cho anh em đang đau đầu vì suspended, limit chi tiêu hoặc bị bóp hạn mức trên acc mới. Với ADORRA, bạn sẽ có độ trust cao hơn, duyệt camp nhanh hơn và sự ổn định cần thiết để scale ngân sách lớn mà không bị vấp ngã giữa đường.",
    imagePosition: 'left' as const,
    backgroundImage: "/home-account-card/3.avif",
    backgroundPosition: 'bottom right',
    backgroundTransform: undefined,
    backgroundZoom: '130%',
    backgroundZoomHover: '100%', // New
    iconType: "google"
  },
  {
    icon: "⚙️",
    title: "PHẦN MỀM",
    description: "Chúng tôi cung cấp phần mềm tự động giúp bạn chủ động trong quá trình chạy, tối ưu hiệu suất làm việc",
    imagePosition: 'right' as const,
    backgroundImage: "/home-account-card/4.avif",
    backgroundPosition: '-150px -1100px',
    backgroundTransform: undefined,
    backgroundZoom: '175%',
    backgroundZoomHover: '205%', // New
    iconType: "software"
  }
];

export default function AccountIntroSection() {
  return (
    <section className="py-20 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
          Các loại tài khoản quảng cáo mà chúng tôi cung cấp
        </h2>
      <div className="container mx-auto max-w-7xl">
        {accountData.map((account, index) => (
          <AccountCard
            key={index}
            icon={account.icon}
            title={account.title}
            description={account.description}
            imagePosition={account.imagePosition}
            backgroundImage={account.backgroundImage}
            backgroundPosition={account.backgroundPosition}
            backgroundTransform={account.backgroundTransform}
            backgroundZoom={account.backgroundZoom}
            backgroundZoomHover={account.backgroundZoomHover}
            iconType={account.iconType}
          />
        ))}
      </div>
    </section>
  );
}
