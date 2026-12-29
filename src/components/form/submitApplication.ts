import { ORG_NAME } from "@/components/layout/navigation";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const TIMEOUT_MS = 15000;

export async function submitApplication(data: FormData): Promise<boolean> {
  if (!ACCESS_KEY) {
    console.warn("Brak NEXT_PUBLIC_WEB3FORMS_KEY, zgłoszenie nie zostało wysłane.");
    return false;
  }

  const text = (name: string) => String(data.get(name) ?? "").trim();

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: `Nowe zgłoszenie rekrutacyjne: ${text("name")}`,
        from_name: ORG_NAME,
        replyto: text("email"),
        botcheck: data.has("botcheck"),
        "Imię i nazwisko": text("name"),
        "E-mail": text("email"),
        "Co kręci": data.getAll("areas").join(", "),
        "Miejscowość lub powiat": text("place"),
        "Link do portfolio": text("portfolio") || "(nie podano)",
        Motywacja: text("why") || "(nie podano)",
        "Zgoda na przetwarzanie danych": data.has("consent") ? "tak" : "nie",
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const result = await response.json();
    return response.ok && result?.success === true;
  } catch {
    return false;
  }
}
