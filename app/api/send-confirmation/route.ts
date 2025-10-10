import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { emailAddress, fullName } = await request.json();

    if (!emailAddress || !fullName) {
      return NextResponse.json(
        { status: 'error', message: 'Missing email or name' },
        { status: 400 }
      );
    }

    // Create transporter using environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Beautiful email template
    const emailHTML = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Xác nhận thông tin - Hoàng Anh Agency</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: bold;">
                    🎉 Cảm ơn bạn đã liên hệ!
                </h1>
                <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">
                    Hoàng Anh Agency - Đối tác tin cậy của bạn
                </p>
            </div>

            <!-- Content -->
            <div style="padding: 40px 30px;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                        <span style="color: white; font-size: 36px;">✓</span>
                    </div>
                </div>

                <h2 style="color: #333333; text-align: center; margin-bottom: 20px; font-size: 24px;">
                    Xin chào ${fullName}!
                </h2>

                <p style="color: #666666; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                    Chúng tôi đã nhận được thông tin liên hệ của bạn và rất vui mừng khi được hỗ trợ bạn trong lĩnh vực quảng cáo số.
                </p>

                <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%); padding: 25px; border-radius: 12px; margin: 30px 0;">
                    <h3 style="color: #ffffff; margin: 0 0 15px 0; font-size: 18px; text-align: center;">
                        📞 Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất!
                    </h3>
                    <p style="color: #ffffff; margin: 0; text-align: center; font-size: 14px; opacity: 0.9;">
                        Đội ngũ chuyên gia của chúng tôi sẽ tư vấn giải pháp tối ưu cho nhu cầu của bạn
                    </p>
                </div>

                <div style="background-color: #f8f9fa; padding: 25px; border-radius: 8px; border-left: 4px solid #667eea; margin: 25px 0;">
                    <h4 style="color: #333333; margin: 0 0 15px 0; font-size: 16px;">
                        🚀 Tại sao chọn Hoàng Anh Agency?
                    </h4>
                    <ul style="color: #666666; margin: 0; padding-left: 20px; line-height: 1.6;">
                        <li>Tài khoản quảng cáo premium, sẵn sàng hoạt động</li>
                        <li>Đội ngũ chuyên gia giàu kinh nghiệm</li>
                        <li>Hỗ trợ 24/7, tư vấn miễn phí</li>
                        <li>Cam kết hiệu quả và minh bạch</li>
                    </ul>
                </div>

                <div style="text-align: center; margin: 30px 0;">
                    <div style="background: linear-gradient(45deg, #667eea, #764ba2); color: white; padding: 15px 30px; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 16px;">
                        💼 Hoàng Anh Agency - Always Active, Fast Growth
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div style="background-color: #2c3e50; color: #ffffff; padding: 30px 20px; text-align: center;">
                <p style="margin: 0 0 10px 0; font-size: 14px;">
                    📧 Email: ${process.env.SMTP_FROM} | 📱 Hotline: 0123 456 789
                </p>
                <p style="margin: 0; font-size: 12px; opacity: 0.8;">
                    © 2025 Hoàng Anh Technology Advertising JSC. All rights reserved.
                </p>
                <div style="margin-top: 15px;">
                    <span style="color: #3498db; margin: 0 10px; font-size: 18px;">📘</span>
                    <span style="color: #e74c3c; margin: 0 10px; font-size: 18px;">📺</span>
                    <span style="color: #25d366; margin: 0 10px; font-size: 18px;">📱</span>
                </div>
            </div>
        </div>
    </body>
    </html>`;

    // Send email
    await transporter.sendMail({
      from: `"Hoàng Anh Agency" <${process.env.SMTP_FROM}>`,
      to: emailAddress,
      subject: '✅ Xác nhận thông tin - Hoàng Anh Agency sẽ liên hệ sớm!',
      html: emailHTML,
    });

    return NextResponse.json({ 
      status: 'success', 
      message: 'Confirmation email sent successfully' 
    });

  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Failed to send confirmation email' },
      { status: 500 }
    );
  }
}