const BREVO_ENDPOINT = "https://api.brevo.com/v3/contacts";
const LIST_IDS_ENV = import.meta.env.VITE_BREVO_LIST_IDS as string | undefined;
const DEFAULT_LIST_IDS = [3];

export interface SubscribeInput {
  email: string;
  name?: string;
}

export interface SubscribeResult {
  ok: boolean;
  duplicate?: boolean;
  message?: string;
}

function parseListIds(): number[] {
  if (!LIST_IDS_ENV) return DEFAULT_LIST_IDS;
  const ids = LIST_IDS_ENV.split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => !isNaN(n));
  return ids.length ? ids : DEFAULT_LIST_IDS;
}

export async function subscribeToNewsletter({ email, name }: SubscribeInput): Promise<SubscribeResult> {
  const apiKey = import.meta.env.VITE_BREVO_API_KEY as string | undefined;
  if (!apiKey) {
    console.error("VITE_BREVO_API_KEY is not configured");
    return { ok: false, message: "Newsletter service is not configured." };
  }

  const attributes: Record<string, string> = { FIRSTNAME: name?.trim() || "" };

  try {
    const response = await fetch(BREVO_ENDPOINT, {
      method: "POST",
      headers: {
        "accept": "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        email,
        attributes,
        listIds: parseListIds(),
        updateEnabled: true,
      }),
    });

    if (response.ok) return { ok: true };

    const data = await response.json().catch(() => ({} as { code?: string; message?: string }));
    if (data?.code === "duplicate_parameter") return { ok: true, duplicate: true };
    if (data?.code === "invalid_parameter") {
      return { ok: false, message: "Please enter a valid email address." };
    }
    return { ok: false, message: data?.message || "Something went wrong. Please try again." };
  } catch (err) {
    console.error("Brevo subscribe error", err);
    return { ok: false, message: "Network error. Please try again." };
  }
}
