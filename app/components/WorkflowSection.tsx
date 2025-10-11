'use client';
import React from 'react';

const WorkflowSection = () => {
    const steps = [
        {
            step: "1",
            title: "Điền thông tin doanh nghiệp hoặc liên hệ trực tiếp với chúng tôi qua Telegram/ Whatsapp",
            description: "Hãy cho chúng tôi biết về trang web và doanh nghiệp của bạn để chúng tôi có thể xem xét liệu bạn có phù hợp với tài khoản quảng cáo cao cấp hay không."
        },
        {
            step: "2",
            title: "Nạp tiền vào tài khoản dễ dàng",
            description: "Sau khi được phê duyệt, tài khoản đại lý của bạn sẽ được chuyển trong vòng 24 giờ. Nạp tiền qua thẻ, tiền điện tử hoặc chuyển khoản ngân hàng trực tiếp."
        },
        {
            step: "3",
            title: "Khởi chạy quảng cáo một cách tự tin",
            description: "Bắt đầu chạy quảng cáo ngay lập tức - với tài khoản ổn định được thiết kế để mở rộng quy mô và bảo vệ khỏi bị cấm hoàn toàn."
        }
    ];

    return (
        <section className="py-16">
            <div className="container mx-auto px-4 max-w-7xl ">
                {/* Single Card containing all content */}
                <div className="bg-[#f0f0f0] rounded-lg overflow-hidden mx-auto flex items-center justify-center relative">
                    {/* Vertical divider */}
                    <div className="hidden lg:block absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-px" style={{ backgroundColor: '#c0c0c0' }} />
                    <div className="grid lg:grid-cols-2 w-full h-full">
                        {/* Left Column - Title */}
                        <div className="p-16 flex flex-col items-start justify-center text-left h-full">
                            <h2 className="text-5xl font-bold text-black mb-6 font-sans" style={{ fontFamily: 'Inter, Arial, Helvetica, sans-serif' }}>
                                Quy trình làm việc
                            </h2>
                            <img
                                src="https://framerusercontent.com/images/wDbFmR9wOzhHixBzkxTrPMOyA.png?scale-down-to=512&width=1080&height=1080"
                                alt="Workflow illustration"
                                className="w-64 h-auto mb-6"
                                style={{ display: 'block' }}
                            />
                            <p className="text-base text-black leading-relaxed">
                                Bắt đầu nhanh chóng, đơn giản với quy trình rõ ràng để đảm bảo chiến dịch của bạn hoạt động trơn tru, không bị gián đoạn
                            </p>
                        </div>

                        {/* Right Column - Steps */}
                        <div className="p-8 space-y-6 flex flex-col items-center justify-center h-full">
                            {steps.map((step, index) => (
                                <div key={index} className="border-b pb-4 last:border-b-0 flex gap-4 items-center justify-center w-full" style={{ borderColor: '#c0c0c0' }}>
                                    <div className="text-7xl font-bold text-black flex-shrink-0 font-sans" style={{ fontFamily: 'Inter, Arial, Helvetica, sans-serif' }}>
                                        {step.step}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xl p-8 text-black leading-relaxed font-medium font-sans" style={{ fontFamily: 'Inter, Arial, Helvetica, sans-serif' }}>
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WorkflowSection;
