// Only rebuild the text, links, images and disclosure elements used by handouts.
// Never attach arbitrary HTML, script, style or event attributes from an import.
function material(html: string, base: string) {
  const template = document.createElement("template");
  template.innerHTML = html;
  const tags = new Set("section div p strong em b i a ul ol li h2 h3 h4 h5 h6 blockquote br pre code hr img figure figcaption details summary table thead tbody tr th td sub sup".split(" "));
  function copy(node: Node, parent: ParentNode) {
    if (node.nodeType === Node.TEXT_NODE) { parent.append(node.textContent || ""); return; }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const source = node as Element;
    const tag = source.localName;
    if (!tags.has(tag)) {
      source.childNodes.forEach(child => copy(child, parent));
      return;
    }
    const el = document.createElement(tag);
    if (el instanceof HTMLAnchorElement) {
      const href = source.getAttribute("href") || "";
      if (/^\/(?![/\\])/.test(href)) el.href = base + href.slice(1);
      else if (/^(https:\/\/|mailto:|#)/i.test(href)) el.href = href;
      if (source.classList.contains("action")) el.className = "content-button content-button--primary";
      el.referrerPolicy = "no-referrer";
    } else if (el instanceof HTMLImageElement) {
      const src = source.getAttribute("src") || "";
      if (!src.startsWith("data:image/webp;base64,")) return;
      el.src = src;
      el.alt = source.getAttribute("alt") || "";
    }
    source.childNodes.forEach(child => copy(child, el));
    parent.append(el);
  }
  const fragment = document.createDocumentFragment();
  template.content.childNodes.forEach(node => copy(node,fragment));
  return fragment;
}

export function setupSession(gate: HTMLElement) {
  const en = document.documentElement.lang === "en";
  const heading = document.querySelector<HTMLElement>("#participant-title")!;
  const shell = gate.querySelector<HTMLElement>("[data-courtesy-shell]")!;
  const form = gate.querySelector("form")!;
  const input = gate.querySelector("input")!;
  const submit = form.querySelector("button")!;
  const message = gate.querySelector<HTMLElement>("[role=alert]")!;
  const content = gate.querySelector<HTMLElement>("[data-participant-content]")!;
  const unlocked = gate.querySelector<HTMLElement>("[data-unlocked]")!;
  const {slug, url, base} = gate.dataset;
  const storage = "workshop:" + location.pathname;
  const encoder = new TextEncoder();
  const fail = (text: string) => { message.textContent = text; message.hidden = false; };
  if (!window.crypto?.subtle) {
    fail(en ? "Open this page over HTTPS." : "Open deze pagina via HTTPS.");
    return;
  }
  const forget = () => { try { sessionStorage.removeItem(storage); } catch { /* storage disabled */ } };
  let payload: ArrayBuffer | undefined;
  const label = submit.textContent;
  async function unlock(saved?: string) {
    if (form.getAttribute("aria-busy") === "true") return;
    form.setAttribute("aria-busy","true");
    message.hidden = true;
    input.removeAttribute("aria-invalid");
    submit.disabled = true;
    // Deriving the key takes a moment on a phone.
    submit.textContent = en ? "Opening …" : "Even openen …";
    const code = input.value.trim();
    input.value = "";
    try {
      if (!payload) {
        const response = await fetch(url!, {credentials:"omit",referrerPolicy:"no-referrer"});
        if (!response.ok) throw Error("Unavailable");
        const bytes = await response.arrayBuffer();
        if (bytes.byteLength < 49 || new TextDecoder().decode(bytes.slice(0,4)) !== "AIP1") throw Error("Invalid file");
        payload = bytes;
      }
      const raw = saved ? Uint8Array.from(atob(saved),c => c.charCodeAt(0)) :
        new Uint8Array(await crypto.subtle.deriveBits({
          name:"PBKDF2",salt:payload.slice(4,20),iterations:600000,hash:"SHA-256"
        },await crypto.subtle.importKey("raw",encoder.encode(code),"PBKDF2",false,["deriveBits"]),256));
      const key = await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]);
      const plain = await crypto.subtle.decrypt({
        name:"AES-GCM", iv:payload.slice(20,32), additionalData:encoder.encode(slug)
      },key,payload.slice(32));
      const doc = JSON.parse(new TextDecoder().decode(plain));
      content.replaceChildren(material(doc.html,base!));
      heading.textContent = doc.title;
      try { sessionStorage.setItem(storage,btoa(String.fromCharCode(...raw))); } catch { /* Ask again on reload. */ }
      shell.hidden = true;
      unlocked.hidden = content.hidden = false;
      content.classList.add("site-motion-reveal");
      heading.focus({preventScroll:true});
    } catch (error) {
      forget();
      if (saved && payload) return;
      if (error instanceof DOMException && error.name === "OperationError") {
        input.setAttribute("aria-invalid", "true");
        fail(en ? "That code is incorrect. Try again." : "Die toegangscode klopt niet. Probeer het nog eens.");
      } else {
        fail(en ? "Could not load the materials. Please try again." : "Het materiaal kon niet geladen worden. Probeer het opnieuw.");
      }
      input.focus();
    } finally {
      submit.disabled = false;
      submit.textContent = label;
      form.removeAttribute("aria-busy");
    }
  }
  form.addEventListener("submit",event=>{event.preventDefault(); void unlock();});
  gate.querySelector("[data-lock]")!.addEventListener("click",()=>{forget();location.reload();});
  let saved: string | null = null;
  try { saved = sessionStorage.getItem(storage); } catch { /* storage disabled */ }
  if (saved) void unlock(saved);
  else submit.disabled = false;
}
