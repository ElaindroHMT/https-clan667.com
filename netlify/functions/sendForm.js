import fetch from "node-fetch";

export async function handler(event) {
  try {
    const body = JSON.parse(event.body);

    const WEBHOOK_URL = process.env.WEBHOOK_URL;

    const embed = {
      title: "📥 Nova inscrição - Formulário 667",
      color: 0x3b82f6,
      fields: Object.entries(body).map(([k,v]) => ({
        name: k,
        value: v.toString() || "N/A",
        inline: false
      })),
      footer: { text: "Sistema de Logs - Clan 667" },
      timestamp: new Date()
    };

    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "Formulário 667", embeds: [embed] })
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: err.message })
    };
  }
}

if (res.ok) {
  statusEl.textContent = "✅ Enviado com sucesso!";
  form.reset();

  // Redireciona para o Discord
  window.location.href = "https://discord.gg/2Bdhzv6z";
} else {
  statusEl.textContent = "❌ Erro ao enviar.";
  console.error(await res.text());
}

try {
  const res = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "Formulário 667", embeds: [embed] })
  });

  if (res.ok) {
    statusEl.textContent = "✅ Enviado com sucesso!";
    form.reset();

    // 🔗 Redireciona para o Discord
    window.location.href = "https://discord.gg/2Bdhzv6z";
  } else {
    statusEl.textContent = "❌ Erro ao enviar.";
    console.error(await res.text());
  }
} catch(err) {
  statusEl.textContent = "⚠️ Falha de conexão.";
  console.error(err);
} finally {
  btn.disabled = false;
}

