import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookToken } from "@/lib/xendit-client";

/**
 * Xendit Invoice Webhook Handler
 * Handles payment notifications from Xendit
 * 
 * Note: Xendit webhooks may send either:
 * - An `event` field (e.g., "invoice.paid", "invoice.expired")
 * - Or just a `status` field (e.g., "PAID", "EXPIRED", "FAILED")
 */
export async function POST(request: NextRequest) {
  try {
    // Verify webhook authenticity
    const callbackToken = request.headers.get("x-callback-token");
    if (!verifyWebhookToken(callbackToken)) {
      console.error("[Xendit Webhook] Invalid callback token");
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Xendit can send either an event field or just status
    const event = body.event;
    const status = body.status;

    console.log(`[Xendit Webhook] Received webhook:`, {
      event: event,
      status: status,
      id: body.id,
      external_id: body.external_id,
    });

    // Handle based on event field if present
    if (event) {
      switch (event) {
        case "invoice.paid":
          await handleInvoicePaid(body);
          break;

        case "invoice.expired":
          await handleInvoiceExpired(body);
          break;

        case "invoice.payment_failed":
          await handleInvoicePaymentFailed(body);
          break;

        default:
          console.log(`[Xendit Webhook] Unhandled event type: ${event}`);
      }
    } 
    // Fallback to status field if no event field
    else if (status) {
      switch (status) {
        case "PAID":
          await handleInvoicePaid(body);
          break;

        case "EXPIRED":
          await handleInvoiceExpired(body);
          break;

        case "FAILED":
          await handleInvoicePaymentFailed(body);
          break;

        default:
          console.log(`[Xendit Webhook] Unhandled status: ${status}`);
      }
    } else {
      console.log(`[Xendit Webhook] No event or status field found in webhook`);
    }

    // Always respond with 200 to acknowledge receipt
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Xendit Webhook] Error processing webhook:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * Handle successful payment
 */
async function handleInvoicePaid(invoice: any) {
  console.log(`[Xendit Webhook] Invoice paid: ${invoice.id}`, {
    external_id: invoice.external_id,
    amount: invoice.amount,
    paid_amount: invoice.paid_amount,
    payment_channel: invoice.payment_channel,
    payment_method: invoice.payment_method,
  });

  // TODO: Update your database with payment success
  // Example:
  // await db.update(orders)
  //   .set({ status: "paid", paidAt: new Date() })
  //   .where(eq(orders.externalId, invoice.external_id));

  // TODO: Send confirmation email to customer
  // await sendPaymentConfirmationEmail(invoice);

  // TODO: Fulfill order or grant access
  // await fulfillOrder(invoice.external_id);
}

/**
 * Handle expired invoice
 */
async function handleInvoiceExpired(invoice: any) {
  console.log(`[Xendit Webhook] Invoice expired: ${invoice.id}`, {
    external_id: invoice.external_id,
    amount: invoice.amount,
  });

  // TODO: Update your database with expiration status
  // Example:
  // await db.update(orders)
  //   .set({ status: "expired" })
  //   .where(eq(orders.externalId, invoice.external_id));

  // TODO: Send expiration notification to customer
  // await sendInvoiceExpiredEmail(invoice);
}

/**
 * Handle payment failure
 */
async function handleInvoicePaymentFailed(invoice: any) {
  console.log(`[Xendit Webhook] Invoice payment failed: ${invoice.id}`, {
    external_id: invoice.external_id,
    amount: invoice.amount,
    failure_code: invoice.failure_code,
  });

  // TODO: Update your database with failure status
  // Example:
  // await db.update(orders)
  //   .set({ status: "payment_failed", failureReason: invoice.failure_code })
  //   .where(eq(orders.externalId, invoice.external_id));

  // TODO: Notify customer of payment failure
  // await sendPaymentFailedEmail(invoice);
}
