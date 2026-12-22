
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: false,
        message: "Kaedah tidak dibenarkan."
      })
    };
  }

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycby-ZrIb4NlTSndTlwIm6a4HPXTfH78gXmR6Vtl-6tWMbaa6vKDPxnI1afzum4cJAuqJJw/exec";

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: event.body
    });

    const result = await response.text();

    return {
      statusCode: response.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      },
      body: result
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: false,
        message: "Gagal menghubungi Google Apps Script.",
        error: error.message
      })
    };
  }
};
