import { ORG_NAME } from "@/components/layout/navigation";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = "d136d21c-2aeb-4833-b982-9489da9c9b8a";
const TIMEOUT_MS = 15000;

export async function submitApplication(data: FormData): Promise<boolean> {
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
