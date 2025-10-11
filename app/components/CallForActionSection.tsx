import React from "react";

const CallForActionSection = () => {
	return (
		<section
			className="relative w-full py-16 px-4 md:px-0 flex justify-center items-center bg-gradient-to-br from-orange-500 via-orange-400 to-[#050915] text-white overflow-hidden"
			style={{ minHeight: "320px" }}
		>
			<div className="max-w-2xl w-full text-center z-10">
				<h2 className="text-2xl md:text-3xl font-extrabold mb-4 leading-tight drop-shadow-lg">
					Ngừng chật vật – Hãy bắt đầu <span className="text-orange-300">Scale Up</span> với <span className="text-orange-200">Hoang Anh Agency Account</span>
				</h2>
				<p className="mb-8 text-base md:text-lg font-medium text-white/90">
					Chúng tôi là chuyên gia giải pháp quảng cáo, cung cấp <span className="font-semibold text-orange-200">Agency Account chống ban</span>, giúp bạn chạy không giới hạn – chỉ tập trung vào hiệu quả.
				</p>
				<a
					href="#lien-he"
					className="inline-block px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-300 animate-bounce"
				>
					👉 Thuê ngay Agency Account cho chiến dịch của bạn!
				</a>
			</div>
			{/* Decorative blurred background */}
			<div className="absolute -top-16 -left-16 w-72 h-72 bg-orange-400 opacity-30 rounded-full blur-3xl z-0" />
			<div className="absolute bottom-0 right-0 w-80 h-80 bg-[#050915] opacity-60 rounded-full blur-2xl z-0" />
		</section>
	);
};

export default CallForActionSection;
