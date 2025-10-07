import Link from "next/link";

interface CreatifyButtonProps {
  text: string;
  onClick?: () => void;
  href?: string;
}

export default function CreatifyButton({ 
  text = "Bắt đầu", 
  onClick, 
  href = "#" 
}: CreatifyButtonProps) {
  const buttonContent = (
    <div className="relative overflow-hidden bg-black text-white px-2 py-2 rounded-lg font-bold text-sm tracking-wider transition-all duration-500 group cursor-pointer min-w-[180px]">
      {/* Blue expanding background with margin from 3 sides */}
      <div className="absolute top-2 left-2 bottom-2 w-12 bg-[#573cff] group-hover:w-[calc(100%-16px)] transition-all duration-500 ease-out rounded"></div>
      
      {/* Content container */}
      <div className="relative z-10 flex items-center gap-4 px-2">
        {/* Icon container - centered in blue area */}
           <div className="w-12 h-12 pr-3 flex items-center justify-center transition-all duration-500 group-hover:translate-x-2">
          <img 
            src="/images/left-arrow.png" 
            alt="arrow" 
            className="w-6 h-6 object-contain filter brightness-0 invert transition-all duration-700" 
          />
        </div>
        
        {/* Text - moves left more on hover with extra space */}
        <span className="relative text-white font-semibold uppercase tracking-wider transition-all duration-500 group-hover:-translate-x-4 pr-4">
          {text}
        </span>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className="inline-block">
        {buttonContent}
      </button>
    );
  }

  return (
    <Link href={href} className="inline-block">
      {buttonContent}
    </Link>
  );
}
