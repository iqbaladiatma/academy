import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { db } from "@/server/db";
import { payments, cryptoPayments, courses } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { eq } from "drizzle-orm";

// GET /api/payment/create - Create payment
export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { courseId, paymentMethod, cryptoCurrency } = body;

    // Get course
    const course = await db.query.courses.findFirst({
      where: eq(courses.id, courseId),
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    if (course.price === 0) {
      return NextResponse.json(
        { error: "This course is free" },
        { status: 400 }
      );
    }

    const externalId = `payment-${nanoid()}`;
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    if (paymentMethod === "xendit") {
      // Create Xendit payment link
      const response = await fetch(
        `${process.env.XENDIT_API_URL || "https://api.xendit.co"}/v2/invoices`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${Buffer.from(
              process.env.XENDIT_SECRET_KEY + ":"
            ).toString("base64")}`,
            "Content-Type": "application/json",
            "for-user-id": process.env.XENDIT_SUBACCOUNT_ID || "",
          },
          body: JSON.stringify({
            external_id: externalId,
            amount: course.price,
            currency: "IDR",
            description: `Pendaftaran Kursus: ${course.title}`,
            customer: {
              given_names: session.user.name,
              email: session.user.email,
            },
            success_redirect_url: `${baseUrl}/payment/success?payment_id=${externalId}`,
            failure_redirect_url: `${baseUrl}/payment/failed?payment_id=${externalId}`,
            invoice_duration: 86400,
          }),
        }
      );

      const invoice = await response.json();

      if (invoice.error_code) {
        return NextResponse.json(
          { error: invoice.message },
          { status: 400 }
        );
      }

      // Save payment record
      await db.insert(payments).values({
        id: nanoid(),
        userId: session.user.id,
        courseId,
        amount: course.price,
        currency: "IDR",
        paymentMethod: "xendit",
        status: "pending",
        externalId,
        invoiceUrl: invoice.invoice_url,
      });

      return NextResponse.json({
        paymentUrl: invoice.invoice_url,
        paymentId: externalId,
      });
    } else if (paymentMethod === "crypto") {
      // Crypto payment via NowPayments alternative (using direct wallet)
      // For demo, we'll show wallet address for payment
      const cryptoAmount = course.priceCrypto || "10"; // USDT
      
      // Save payment record
      await db.insert(payments).values({
        id: nanoid(),
        userId: session.user.id,
        courseId,
        amount: course.price,
        currency: "IDR",
        paymentMethod: "crypto",
        status: "pending",
        externalId,
        metadata: JSON.stringify({ cryptoCurrency }),
      });

      // Save crypto payment details
      await db.insert(cryptoPayments).values({
        id: nanoid(),
        paymentId: externalId,
        cryptoCurrency: cryptoCurrency || "USDT",
        network: "TRC20",
        walletAddress: process.env.CRYPTO_WALLET_ADDRESS || "DemoWalletAddress",
        amountCrypto: cryptoAmount,
        amountUsd: (course.price / 15000).toFixed(2), // Approximate IDR to USD
        exchangeRate: "15000",
      });

      return NextResponse.json({
        paymentId: externalId,
        cryptoCurrency: cryptoCurrency || "USDT",
        network: "TRC20",
        walletAddress: process.env.CRYPTO_WALLET_ADDRESS || "DemoWalletAddress",
        amountCrypto: cryptoAmount,
        instructions: `Send ${cryptoAmount} ${cryptoCurrency || "USDT"} to the wallet address above. Payment will be confirmed after 1 network confirmation.`,
      });
    }

    return NextResponse.json(
      { error: "Invalid payment method" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Failed to create payment:", error);
    return NextResponse.json(
      { error: "Failed to create payment" },
      { status: 500 }
    );
  }
}
