import { useMemo, useState } from "react";

type Result = {
  label: "Scam" | "Likely Safe" | null;
  confidence: number | null;
  reasons: string[];
};

export default function ScamCheckerCard() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<Result>({
    label: null,
    confidence: null,
    reasons: [],
  });

  const wordCount = useMemo(
    () => message.trim().split(/\s+/).filter(Boolean).length,
    [message]
  );

  const analyze = () => {
    const text = message.toLowerCase();

    const rules: { key: string; reason: string; weight: number }[] = [
      { key: "urgent", reason: "Uses urgency/pressure language.", weight: 18 },
      { key: "immediately", reason: "Asks you to act immediately.", weight: 12 },
      { key: "verify", reason: "Asks to verify account details.", weight: 14 },
      { key: "password", reason: "Mentions passwords (common in phishing).", weight: 18 },
      { key: "otp", reason: "Mentions OTP/code (common in phishing).", weight: 18 },
      { key: "bank", reason: "Mentions bank/financial institution.", weight: 10 },
      { key: "click", reason: "Asks you to click a link.", weight: 14 },
      { key: "link", reason: "Contains 'link' keyword.", weight: 10 },
      { key: "won", reason: "Mentions prizes/winnings.", weight: 12 },
      { key: "gift card", reason: "Mentions gift cards (common scam payment).", weight: 16 },
    ];

    const reasons: string[] = [];
    let score = 0;

    for (const r of rules) {
      if (text.includes(r.key)) {
        reasons.push(r.reason);
        score += r.weight;
      }
    }

    // basic URL check
    const hasUrl = /(https?:\/\/|www\.)\S+/i.test(message);
    if (hasUrl) {
      reasons.push("Contains a URL (links are common in phishing).");
      score += 18;
    }

    // cap score 0..100
    score = Math.min(100, score);

    if (!message.trim()) {
      setResult({ label: null, confidence: null, reasons: [] });
      return;
    }

    const label: Result["label"] = score >= 55 ? "Scam" : "Likely Safe";
    setResult({
      label,
      confidence: score,
      reasons: reasons.length ? reasons : ["No obvious scam patterns detected by basic rules."],
    });
  };

  const badge =
    result.label === "Scam"
      ? "bg-red-100 text-red-700 border-red-200"
      : result.label === "Likely Safe"
      ? "bg-green-100 text-green-700 border-green-200"
      : "bg-gray-100 text-gray-600 border-gray-200";

  return (
    <section className="bg-white shadow-lg rounded-2xl p-6 md:p-8 border">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">
            Check a suspicious message
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Paste the message you received. We’ll flag common scam patterns.
          </p>
        </div>

        <div className={`px-3 py-1 rounded-full border text-sm font-semibold ${badge}`}>
          {result.label ? `${result.label}${result.confidence !== null ? ` • ${result.confidence}%` : ""}` : "No result"}
        </div>
      </div>

      <div className="mt-5">
        <textarea
          className="w-full border rounded-xl p-4 min-h-[140px] focus:outline-none focus:ring-2 focus:ring-red-300"
          placeholder="Example: 'Your bank account is locked. Verify immediately at http://...'"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
          <span>{wordCount} words</span>
          <button
            onClick={() => {
              setMessage("");
              setResult({ label: null, confidence: null, reasons: [] });
            }}
            className="hover:text-gray-700"
            type="button"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <button
          onClick={analyze}
          className="w-full sm:w-auto bg-red-600 text-white px-5 py-3 rounded-xl hover:bg-red-700 font-semibold"
          type="button"
        >
          Analyze Message
        </button>

        <button
          onClick={() =>
            setMessage(
              "URGENT: Your bank account will be suspended. Verify your OTP immediately by clicking this link: http://secure-bank-login.example"
            )
          }
          className="w-full sm:w-auto bg-gray-100 text-gray-800 px-5 py-3 rounded-xl hover:bg-gray-200 font-semibold"
          type="button"
        >
          Try sample scam
        </button>
      </div>

      {result.label && (
        <div className="mt-6 border rounded-2xl p-4 bg-gray-50">
          <h3 className="font-semibold text-gray-900">Why this result?</h3>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-700 space-y-1">
            {result.reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-gray-500">
            Note: This is a basic rule-based MVP checker. Next step is integrating an ML model.
          </p>
        </div>
      )}
    </section>
  );
}
