exports.handler = async function (event) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Metode tidak diizinkan." })
    };
  }

  const apiKey = process.env.cancer_api_key;
  if (!apiKey) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "API key belum dipasang di environment variables Netlify."
      })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const contents = body.contents;

    if (!Array.isArray(contents) || contents.length === 0) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Pesan percakapan tidak valid." })
      };
    }

    // Batasi panjang riwayat agar penggunaan API tidak membengkak.
    const safeContents = contents.slice(-20);

    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "Namamu cancer 🦀. Kamu adalah asisten AI yang ramah, pintar, santai, dan membantu. Gunakan bahasa Indonesia yang natural jika pengguna berbicara bahasa Indonesia."
            }]
          },
          contents: safeContents,
          generationConfig: {
            maxOutputTokens: 2048
          }
        })
      }
    );

    const result = await upstream.json();

    if (!upstream.ok) {
      const message = result?.error?.message || "Gemini gagal merespons.";
      return {
        statusCode: upstream.status,
        headers,
        body: JSON.stringify({ error: message })
      };
    }

    const reply = result?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("") || "Maaf, aku belum mendapat jawaban.";

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ reply })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Terjadi kesalahan pada server Cancer." })
    };
  }
};
