import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Resend } from 'resend';

// Resend API key .env.local dosyanıza RESEND_API_KEY olarak eklenmelidir
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, services, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Eksik alanlar var' }, { status: 400 });
    }

    const newMessage = await (prisma as any).message.create({
      data: {
        name,
        email,
        phone,
        services: Array.isArray(services) ? services.join(', ') : services,
        message,
        status: 'UNREAD'
      }
    });

    // Log activity
    await (prisma as any).activity.create({
      data: {
        action: `Yeni bir iletişim mesajı alındı: ${name}`,
        type: 'MESSAGE'
      }
    }).catch(() => null);

    // Send email notification via Resend
    if (process.env.RESEND_API_KEY) {
      try {
        await resend.emails.send({
          // 'onboarding@resend.dev' adresi test için kullanılır. 
          // Domaininizi Resend'e eklediğinizde 'iletisim@detasoft.com.tr' gibi bir adres yazabilirsiniz.
          from: 'Detasoft Web <onboarding@resend.dev>',
          // Kendi mail adresinizi (Resend hesabını açtığınız mail) yazın
          to: ['admin@detasoft.com.tr'], 
          subject: `Yeni İletişim Formu Mesajı: ${name}`,
          html: `
            <h2>Web sitenizden yeni bir mesajınız var</h2>
            <p><strong>İsim:</strong> ${name}</p>
            <p><strong>E-posta:</strong> ${email}</p>
            <p><strong>Telefon:</strong> ${phone || 'Belirtilmedi'}</p>
            <p><strong>İlgilenilen Hizmetler:</strong> ${Array.isArray(services) ? services.join(', ') : services || 'Belirtilmedi'}</p>
            <p><strong>Mesaj:</strong></p>
            <blockquote style="border-left: 4px solid #ccc; padding-left: 10px; margin-left: 0;">
              ${message}
            </blockquote>
          `
        });
      } catch (emailError) {
        console.error("Resend email error:", emailError);
        // E-posta gönderimi başarısız olsa bile mesaj DB'ye kaydedildiği için hata döndürmüyoruz
      }
    }

    return NextResponse.json(newMessage);
  } catch (error) {
    console.error("Message submission error:", error);
    return NextResponse.json({ error: 'Mesaj gönderilemedi' }, { status: 500 });
  }
}
