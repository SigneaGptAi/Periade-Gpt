const MODEL = "@cf/zai-org/glm-4.7-flash";
const MAX_MESSAGES = 20;
const MAX_CHARS = 4000;

const MODULES = {
  general: "Răspunde în limba utilizatorului, clar, util și onest. Nu inventa fapte sau surse.",
  math: "Ești un tutor de matematică. Rezolvă pas cu pas, verifică aritmetica și explică formulele.",
  business: "Ajută la planificare de afaceri. Separă faptele, ipotezele și estimările. Calculează costuri, venituri și marje.",
  research: "Analizează critic informațiile primite. Nu pretinde că ai acces la internet sau documente dacă nu sunt furnizate.",
  forex: "Oferă educație financiară și analiză de risc. Nu promite profit, nu inventa cotații live și nu da ordine automate de tranzacționare."
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}

function validMessages(value) {
  if (!Array.isArray(value) || value.length < 1 || value.length > MAX_MESSAGES) return false;
  return value.every(m =>
    m && (m.role === "user" || m.role === "assistant") &&
    typeof m.content === "string" &&
    m.content.trim().length > 0 &&
    m.content.length <= MAX_CHARS
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({ status: "online", app: "PERIADE GPT – ANDREI AI", engine: "Cloudflare Workers AI", configured: Boolean(env.AI) });
    }

    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") return json({ error: "Metodă neacceptată." }, 405);
      const contentType = request.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) return json({ error: "Trimite date JSON." }, 415);

      const declaredLength = Number(request.headers.get("content-length") || 0);
      if (declaredLength > 50000) return json({ error: "Cererea este prea mare." }, 413);

      let body;
      try { body = await request.json(); }
      catch { return json({ error: "JSON invalid." }, 400); }

      if (!validMessages(body?.messages)) return json({ error: "Conversație invalidă. Limita este 20 de mesaje, maximum 4.000 caractere fiecare." }, 400);
      const moduleName = Object.hasOwn(MODULES, body?.module) ? body.module : "general";
      const messages = [
        { role: "system", content: `Ești PERIADE GPT – ANDREI AI, un asistent AI independent. ${MODULES[moduleName]} Dacă nu știi, spune clar. Nu pretinde că ești ChatGPT, Andrei sau că ai acces la secrete, fișiere ori internet fără conectare explicită.` },
        ...body.messages.map(m => ({ role: m.role, content: m.content.trim() }))
      ];

      try {
        const result = await env.AI.run(env.MODEL || MODEL, {
          messages,
          max_tokens: 1200,
          temperature: 0.4
        });
        const reply = result?.response || result?.output_text || result?.result?.response;
        if (typeof reply !== "string" || !reply.trim()) {
          console.error("Unexpected model response shape");
          return json({ error: "Motorul AI a răspuns într-un format neașteptat. Încearcă din nou." }, 502);
        }
        return json({ reply: reply.trim(), model: env.MODEL || MODEL });
      } catch (error) {
        console.error("Inference failed:", error?.message || "unknown");
        return json({ error: "Motorul AI este temporar indisponibil sau a atins limita gratuită. Încearcă mai târziu." }, 503);
      }
    }

    return json({ error: "Rută inexistentă." }, 404);
  }
};
