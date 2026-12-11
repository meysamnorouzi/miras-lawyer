"use server";

import { services } from "@/content/services";
import { toEnDigits } from "@/lib/utils";
import { WP_URL, wpEnabled } from "@/lib/wordpress";

export type ConsultState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "phone" | "topic" | "message", string>>;
  values?: Record<string, string>;
};

const METHODS = ["تلفنی", "حضوری", "آنلاین"];

/**
 * Receives the consultation form.
 * Delivery targets (any that are configured):
 *  1. WordPress: a private "consultation" post (needs WP_APP_USER + WP_APP_PASSWORD,
 *     an Application Password: core WordPress, no plugin).
 *  2. CONSULT_WEBHOOK_URL: JSON POST (Zapier, n8n, Make, a bot …).
 */
export async function submitConsultation(_prev: ConsultState, form: FormData): Promise<ConsultState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    phone: toEnDigits(get("phone")).replace(/[\s\-()]/g, ""),
    topic: get("topic"),
    method: get("method"),
    message: get("message").slice(0, 2000),
    page: get("page").slice(0, 300),
  };

  // Honeypot: bots fill every field.
  if (get("company")) return { status: "success", message: "درخواست شما ثبت شد." };

  const errors: ConsultState["errors"] = {};
  if (values.name.length < 2) errors.name = "لطفاً نام خود را وارد کنید.";
  if (!/^\+?\d{8,15}$/.test(values.phone)) errors.phone = "شماره تماس معتبر نیست.";
  if (values.topic && !services.some((s) => s.title === values.topic) && values.topic !== "سایر موارد") {
    errors.topic = "موضوع نامعتبر است.";
  }
  if (Object.keys(errors).length) {
    return { status: "error", errors, values, message: "لطفاً موارد مشخص‌شده را بررسی کنید." };
  }

  const method = METHODS.includes(values.method) ? values.method : "تلفنی";
  const delivered: boolean[] = [];

  if (wpEnabled && process.env.WP_APP_USER && process.env.WP_APP_PASSWORD) {
    delivered.push(await sendToWordPress({ ...values, method }));
  }
  if (process.env.CONSULT_WEBHOOK_URL) {
    delivered.push(await sendToWebhook({ ...values, method }));
  }

  if (delivered.length === 0) {
    if (process.env.NODE_ENV === "production") {
      console.error("[consultation] no delivery target configured: set WP_APP_* or CONSULT_WEBHOOK_URL");
      return {
        status: "error",
        values,
        message: "ارسال آنلاین در حال حاضر ممکن نیست؛ لطفاً با شماره دفتر تماس بگیرید.",
      };
    }
    console.info("[consultation] (dev) new request:", { ...values, method });
    delivered.push(true);
  }

  if (!delivered.some(Boolean)) {
    return { status: "error", values, message: "خطایی رخ داد. لطفاً دوباره تلاش کنید یا تماس بگیرید." };
  }

  return {
    status: "success",
    message: `${values.name} عزیز، درخواست شما ثبت شد. همکاران ما به‌زودی با شما تماس می‌گیرند.`,
  };
}

type Lead = Record<string, string>;

function leadText(l: Lead) {
  return [
    `نام: ${l.name}`,
    `تلفن: ${l.phone}`,
    `موضوع: ${l.topic || "-"}`,
    `نوع مشاوره: ${l.method}`,
    `صفحه: ${l.page || "-"}`,
    "",
    l.message || "(بدون توضیحات)",
  ].join("\n");
}

async function sendToWordPress(l: Lead) {
  try {
    const auth = Buffer.from(`${process.env.WP_APP_USER}:${process.env.WP_APP_PASSWORD}`).toString("base64");
    const res = await fetch(`${WP_URL}/wp-json/wp/v2/consultations`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Basic ${auth}` },
      body: JSON.stringify({
        title: `${l.name} · ${l.topic || "مشاوره"}`,
        content: leadText(l).replace(/\n/g, "<br>"),
        status: "private",
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) console.error("[consultation] WordPress responded", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[consultation] WordPress failed", e);
    return false;
  }
}

async function sendToWebhook(l: Lead) {
  try {
    const res = await fetch(process.env.CONSULT_WEBHOOK_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...l, text: leadText(l) }),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch (e) {
    console.error("[consultation] webhook failed", e);
    return false;
  }
}
