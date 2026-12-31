/* Albéor — Bouton « Recommander » : partage prêt à l'emploi (WhatsApp, SMS, e-mail, Telegram, copier...) */
(function () {
  const SITE = 'https://loul43210.github.io/lumina-photos/';

  const MSG = {
    fr: {
      title: '📣 Recommander Albéor',
      intro: 'Envoyez ce message à vos proches (vous pouvez le modifier avant) :',
      body:
        "📸 Vous prenez beaucoup de photos avec votre téléphone… mais vous ne les copiez et ne les classez jamais ?\n\n" +
        "Essayez Albéor, 100 % gratuit :\n" +
        "✅ Copiez vos photos du téléphone vers votre ordinateur en un clic (même à distance, et même PC éteint grâce au dossier tampon)\n" +
        "✅ Reconnaissance faciale : retrouvez chaque proche en un instant, tout reste privé sur votre ordinateur\n" +
        "✅ Classement facile par date, lieu, personne ou dossier\n" +
        "✅ Doublons et photos abîmées repérés automatiquement\n" +
        "✅ Logiciel Windows, appli Android et iPhone / iPad\n\n" +
        "👉 Téléchargez-le ici : " + SITE,
      subject: 'Essayez Albéor pour classer vos photos',
      copy: '📋 Copier', copied: '✅ Message copié !', share: '📤 Partager…', mail: '✉️ E-mail', close: 'Fermer',
    },
    en: {
      title: '📣 Recommend Albéor',
      intro: 'Send this message to your friends and family (you can edit it first):',
      body:
        "📸 You take lots of photos with your phone… but never copy or sort them?\n\n" +
        "Try Albéor, 100% free:\n" +
        "✅ Copy your phone photos to your computer in one click (even remotely, and even when your PC is off thanks to the online buffer folder)\n" +
        "✅ Face recognition: find every loved one instantly, everything stays private on your computer\n" +
        "✅ Easy sorting by date, place, person or folder\n" +
        "✅ Duplicates and damaged photos found automatically\n" +
        "✅ Windows software, Android app and iPhone / iPad\n\n" +
        "👉 Download it here: " + SITE,
      subject: 'Try Albéor to organize your photos',
      copy: '📋 Copy', copied: '✅ Message copied!', share: '📤 Share…', mail: '✉️ Email', close: 'Close',
    },
    es: {
      title: '📣 Recomendar Albéor',
      intro: 'Envía este mensaje a tus seres queridos (puedes editarlo antes):',
      body:
        "📸 ¿Haces muchas fotos con el móvil… pero nunca las copias ni las ordenas?\n\n" +
        "Prueba Albéor, 100 % gratis:\n" +
        "✅ Copia las fotos del móvil al ordenador con un clic (incluso a distancia y con el PC apagado gracias a la carpeta intermedia en línea)\n" +
        "✅ Reconocimiento facial: encuentra a cada persona al instante, todo se queda en tu ordenador\n" +
        "✅ Clasificación fácil por fecha, lugar, persona o carpeta\n" +
        "✅ Duplicados y fotos dañadas detectados automáticamente\n" +
        "✅ Programa para Windows, app Android e iPhone / iPad\n\n" +
        "👉 Descárgalo aquí: " + SITE,
      subject: 'Prueba Albéor para ordenar tus fotos',
      copy: '📋 Copiar', copied: '✅ ¡Mensaje copiado!', share: '📤 Compartir…', mail: '✉️ Correo', close: 'Cerrar',
    },
    it: {
      title: '📣 Consiglia Albéor',
      intro: 'Invia questo messaggio ai tuoi cari (puoi modificarlo prima):',
      body:
        "📸 Scatti tante foto con il telefono… ma non le copi e non le ordini mai?\n\n" +
        "Prova Albéor, gratuito al 100 %:\n" +
        "✅ Copia le foto dal telefono al computer con un clic (anche a distanza e con il PC spento grazie alla cartella buffer online)\n" +
        "✅ Riconoscimento facciale: ritrova ogni persona in un attimo, tutto resta privato sul tuo computer\n" +
        "✅ Ordinamento facile per data, luogo, persona o cartella\n" +
        "✅ Duplicati e foto danneggiate individuati automaticamente\n" +
        "✅ Programma per Windows, app Android e iPhone / iPad\n\n" +
        "👉 Scaricalo qui: " + SITE,
      subject: 'Prova Albéor per ordinare le tue foto',
      copy: '📋 Copia', copied: '✅ Messaggio copiato!', share: '📤 Condividi…', mail: '✉️ E-mail', close: 'Chiudi',
    },
    de: {
      title: '📣 Albéor weiterempfehlen',
      intro: 'Senden Sie diese Nachricht an Freunde und Familie (vorher bearbeitbar):',
      body:
        "📸 Sie machen viele Fotos mit dem Handy … kopieren und sortieren sie aber nie?\n\n" +
        "Probieren Sie Albéor, 100 % kostenlos:\n" +
        "✅ Handyfotos mit einem Klick auf den Computer kopieren (auch aus der Ferne und bei ausgeschaltetem PC dank Online-Zwischenordner)\n" +
        "✅ Gesichtserkennung: Finden Sie jede Person sofort, alles bleibt privat auf Ihrem Computer\n" +
        "✅ Einfaches Sortieren nach Datum, Ort, Person oder Ordner\n" +
        "✅ Duplikate und beschädigte Fotos werden automatisch gefunden\n" +
        "✅ Windows-Programm, Android-App und iPhone / iPad\n\n" +
        "👉 Hier herunterladen: " + SITE,
      subject: 'Albéor zum Sortieren Ihrer Fotos',
      copy: '📋 Kopieren', copied: '✅ Nachricht kopiert!', share: '📤 Teilen…', mail: '✉️ E-Mail', close: 'Schließen',
    },
  };

  function currentLang() {
    try {
      if (window.AlbeorI18n && window.AlbeorI18n.getLanguage) return window.AlbeorI18n.getLanguage();
    } catch {}
    try {
      const s = localStorage.getItem('albeor-lang');
      if (s && MSG[s]) return s;
    } catch {}
    const nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    return MSG[nav] ? nav : 'fr';
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch { return false; }
  }

  function open() {
    const L = MSG[currentLang()] || MSG.fr;
    document.getElementById('albeor-share-overlay')?.remove();
    const ov = document.createElement('div');
    ov.id = 'albeor-share-overlay';
    ov.setAttribute('data-no-i18n', '1');
    ov.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(8,9,13,0.88);display:flex;align-items:center;justify-content:center;padding:14px;font-family:inherit';
    const btn = 'padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:#1c2230;color:#f3f4f7;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:none;text-align:center';
    ov.innerHTML = `
      <div style="background:#151822;border:1px solid rgba(229,169,92,0.45);border-radius:18px;padding:20px 22px;width:min(560px,100%);max-height:92vh;overflow:auto;box-shadow:0 24px 60px rgba(0,0,0,0.6);color:#f3f4f7">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <h2 style="margin:0;font-size:18px;color:#f5c37f">${L.title}</h2>
          <button id="as-close" style="background:none;border:none;color:#939bb0;font-size:20px;cursor:pointer">✕</button>
        </div>
        <div style="font-size:12.5px;color:#939bb0;margin-bottom:10px">${L.intro}</div>
        <textarea id="as-text" rows="11" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:#0e1017;color:#f3f4f7;font-family:inherit;font-size:13.5px;line-height:1.5;resize:vertical">${L.body}</textarea>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:12px">
          <button id="as-copy" style="${btn};background:linear-gradient(135deg,#f5c37f,#d98f3a);color:#16120c;border:none">${L.copy}</button>
          <a id="as-wa" target="_blank" rel="noopener" style="${btn}">💬 WhatsApp</a>
          <a id="as-sms" style="${btn}">📱 SMS</a>
          <a id="as-mail" style="${btn}">${L.mail}</a>
          <a id="as-tg" target="_blank" rel="noopener" style="${btn}">✈️ Telegram</a>
          <button id="as-native" style="${btn};display:none">${L.share}</button>
        </div>
        <div id="as-info" style="min-height:18px;margin-top:10px;font-size:12.5px;color:#46c889;text-align:center"></div>
      </div>`;
    document.body.appendChild(ov);

    const ta = ov.querySelector('#as-text');
    const refreshLinks = () => {
      const t = encodeURIComponent(ta.value);
      ov.querySelector('#as-wa').href = 'https://wa.me/?text=' + t;
      ov.querySelector('#as-sms').href = 'sms:?&body=' + t;
      ov.querySelector('#as-mail').href = 'mailto:?subject=' + encodeURIComponent(L.subject) + '&body=' + t;
      ov.querySelector('#as-tg').href = 'https://t.me/share/url?url=' + encodeURIComponent(SITE) + '&text=' + t;
    };
    refreshLinks();
    ta.addEventListener('input', refreshLinks);
    ov.querySelector('#as-close').addEventListener('click', () => ov.remove());
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.remove(); });
    ov.querySelector('#as-copy').addEventListener('click', async () => {
      const ok = await copyText(ta.value);
      ov.querySelector('#as-info').textContent = ok ? L.copied : '';
    });
    if (navigator.share) {
      const nb = ov.querySelector('#as-native');
      nb.style.display = 'block';
      nb.addEventListener('click', () => {
        navigator.share({ title: 'Albéor', text: ta.value }).catch(() => {});
      });
    }
  }

  function bind() {
    document.querySelectorAll('[data-albeor-share]').forEach((el) => {
      if (el.__shareBound) return;
      el.__shareBound = true;
      el.addEventListener('click', (e) => { e.preventDefault(); open(); });
    });
  }

  window.AlbeorShare = { open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
