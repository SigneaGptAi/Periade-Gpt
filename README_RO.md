# PERIADE GPT – ANDREI AI
Versiunea 1.0 · Aplicație PWA online pentru Android și Windows

## Ce include
- Interfață web instalabilă (PWA), fără framework-uri sau biblioteci externe în browser.
- Backend Cloudflare Worker: cheia și apelul motorului AI nu sunt expuse în JavaScript-ul clientului.
- Cloudflare Workers AI prin binding `AI`.
- Module: AI general, matematică, business, cercetare și educație Forex.
- Istoric local în browser (localStorage); nu este sincronizat între dispozitive și nu este trimis ca bază de date.
- Validare input, limită de dimensiune și mesaje de eroare controlate.
- Service worker care cache-uiește doar interfața, nu răspunsurile API.

## Cost
Cloudflare publică pentru Workers AI o alocație gratuită de 10.000 Neurons/zi pe planul Workers Free. După epuizarea alocației, cererile AI pot fi refuzate până la resetarea zilnică. Nu este AI nelimitat și gratuit. Unele modele pot necesita plan plătit; modelul inițial configurat aici este `@cf/zai-org/glm-4.7-flash`, listat de Cloudflare între modelele disponibile pe planul Free la data pregătirii proiectului. Disponibilitatea și cotele se pot schimba.

Hostingul Worker și livrarea fișierelor statice se încadrează în limitele gratuite Cloudflare Workers. Vezi documentația oficială înainte de lansare.

## Lansare (fără card API OpenAI)
1. Creează un cont Cloudflare și verifică e-mailul.
2. Pe calculator instalează Node.js 20+.
3. Extrage arhiva și deschide terminalul în folderul `PERIADE_GPT_ANDREI_AI`.
4. Rulează `npm install`.
5. Rulează `npx wrangler login` și aprobă accesul în browser.
6. Rulează `npm run check`. Dacă verificarea trece, continuă.
7. Rulează `npm run deploy`.
8. Terminalul va afișa adresa `https://periade-gpt-andrei-ai.<subdomeniu>.workers.dev`.
9. Deschide adresa pe Android sau Windows și testează mesajele.
10. Pentru Android: Chrome → meniul ⋮ → „Instalează aplicația” / „Adaugă la ecranul de pornire”.
11. Pentru Windows: Edge sau Chrome → pictograma de instalare din bara de adrese sau meniul browserului.

## Configurare model
Modelul este configurat în `wrangler.jsonc`, la `vars.MODEL`. Nu schimba modelul decât cu un ID exact din catalogul Workers AI care este disponibil pe planul tău.

## Integrarea botului lui Andrei
Nu am primit încă API-ul, codul sau documentația botului propriu al lui Andrei Traian Periade. De aceea această versiune pornește cu Workers AI, nu pretinde că include botul lui Andrei. Pentru integrare trimiteți:
- adresa endpoint-ului API;
- formatul cererii și răspunsului;
- metoda de autentificare (secretul se configurează numai pe server);
- condițiile de licență și permisiunea de integrare.

Nu trimiteți chei API în conversație, GitHub sau în fișierele publice.

## Auditul proiectelor anterioare
1. Versiunea Node/Express anterioară folosea Express 5 și ruta `app.get("*", ...)`; în Express 5 wildcard-ul trebuie numit, deci această rută poate opri pornirea serverului. Proiectul actual nu folosește Express.
2. Versiunea anterioară depindea de `OPENAI_API_KEY` și de un model API. Aceasta nu este o soluție garantat gratuită. Proiectul actual folosește Workers AI cu alocație gratuită documentată.
3. Manifestul anterior avea `icons: []`, ceea ce poate împiedica instalarea PWA pe unele dispozitive. Proiectul actual include iconuri PNG 192 și 512.
4. Service worker-ul anterior lista `/icon.svg`; dacă fișierul lipsea, `cache.addAll()` putea eșua și instalarea cache-ului se întrerupea. Proiectul actual include toate fișierele listate.
5. Fișierele `_routes.json` anterioare au structură JSON validă în fragmentele recuperate. Nu putem confirma poziția lor în proiect sau rezultatul deploy-ului vechi fără arhiva completă.
6. Proiectele vechi nu ofereau memorie persistentă pe server, conturi utilizator sau backup. Istoricul acestei versiuni este local în browser, nu este backup și se poate pierde dacă se șterg datele browserului.

## Teste înainte de lansare
- `npm run check` verifică sintaxa JavaScript locală.
- `GET /api/health` trebuie să răspundă cu `status: online`.
- Trimite un mesaj de test în aplicație și verifică răspunsul.
- Testează pe Android și Windows.
- Testează când cota gratuită este epuizată: aplicația trebuie să afișeze mesaj de indisponibilitate, nu să se blocheze.

## Limite importante
- Niciun program nu poate garanta „zero erori” în orice dispozitiv sau la orice schimbare a serviciilor externe. Proiectul trece verificările statice locale; testul live depinde de contul Cloudflare și de model.
- Nu există sincronizare cloud, conturi, criptare end-to-end, backup sau protecție împotriva abuzului distribuit în această versiune. Nu introduce date secrete sau sensibile.
- Nu este o copie a ChatGPT și nu conține codul, greutățile sau secretele sale.
- Forex este educațional; fără cotații live și fără tranzacții automate.
