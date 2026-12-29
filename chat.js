
export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  const apiKey = process.env.cancer_api_key?.trim();

  if (!apiKey) {
    return new Response(JSON.stringify({
      error: "API Gemini belum diatur oleh pemilik website."
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const { contents } = await request.json();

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
          contents,
          generationConfig: { maxOutputTokens: 2048 }
        })
      }
    );

    const data = await upstream.json();

    return new Response(JSON.stringify(data), {
      status: upstream.status,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    return new Response(JSON.stringify({
      error: "Permintaan ke Gemini gagal."
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
