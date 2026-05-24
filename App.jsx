import React, { useState } from "react";

export default function TranslatorApp() {
  const [english, setEnglish] = useState("");
  const [spanish, setSpanish] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("mexican"); // mexican or standard

  const translateText = async () => {
    if (!english.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: english,
          source: "en",
          target: "es",
          format: "text",
        }),
      });

      const data = await response.json();

      if (!data.translatedText) {
        setError("Translation failed.");
        setLoading(false);
        return;
      }

      let translated = data.translatedText;

      // 🔥 Mexican Spanish flavor layer (for your film aesthetic)
      if (mode === "mexican") {
        translated = translated
          .replace(/hola/gi, "qué onda")
          .replace(/amigo/gi, "wey")
          .replace(/trabajo/gi, "jale")
          .replace(/dinero/gi, "lana")
          .replace(/coche|automóvil/gi, "troca");
      }

      setSpanish(translated);
    } catch (err) {
      setError("Could not connect to translation server.");
    }

    setLoading(false);
  };

  const copyTranslation = async () => {
    if (!spanish) return;
    await navigator.clipboard.writeText(spanish);
    alert("Copied!");
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-center mb-2">
          English → Spanish Translator
        </h1>
        <p className="text-center text-gray-400 mb-6">
          Experimental language system
        </p>

        {/* MODE SWITCH */}
        <div className="flex justify-center mb-6">
          <div className="flex gap-2 bg-black/40 p-2 rounded-xl border border-white/20">
            <button
              onClick={() => setMode("standard")}
              className={`px-4 py-2 rounded-lg ${
                mode === "standard" ? "bg-white text-black" : "text-white"
              }`}
            >
              Standard
            </button>

            <button
              onClick={() => setMode("mexican")}
              className={`px-4 py-2 rounded-lg ${
                mode === "mexican" ? "bg-white text-black" : "text-white"
              }`}
            >
              Mexican
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <textarea
            value={english}
            onChange={(e) => setEnglish(e.target.value)}
            placeholder="Type English here..."
            className="h-64 p-4 rounded-xl bg-black/40 border border-white/20 outline-none"
          />

          <textarea
            value={spanish}
            readOnly
            placeholder="Translation appears here..."
            className="h-64 p-4 rounded-xl bg-black/40 border border-white/20 outline-none"
          />
        </div>

        {error && (
          <p className="text-red-400 mt-4 text-center">{error}</p>
        )}

        <div className="flex gap-4 justify-center mt-6">
          <button
            onClick={translateText}
            disabled={loading}
            className="px-6 py-2 bg-white text-black rounded-xl font-bold"
          >
            {loading ? "Translating..." : "Translate"}
          </button>

          <button
            onClick={copyTranslation}
            className="px-6 py-2 bg-white/10 border border-white/20 rounded-xl"
          >
            Copy
          </button>

          <button
            onClick={() => {
              setEnglish("");
              setSpanish("");
              setError("");
            }}
            className="px-6 py-2 bg-white/10 border border-white/20 rounded-xl"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
