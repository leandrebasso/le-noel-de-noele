/* ============================================================
   LE NOËL DE NOËLE — la magie du site.
   Tu n’as normalement rien à modifier ici :
   tout le contenu se personnalise dans cadeaux.js.
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.NOEL || { cadeaux: [], boules: [] };
  var total = (DATA.cadeaux || []).length;
  var CLE = "noel-noele-cadeaux-v1";
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // ---------- Se souvenir des cadeaux déjà ouverts ----------
  var ouverts = new Set();
  try {
    var sauve = JSON.parse(localStorage.getItem(CLE) || "[]");
    if (Array.isArray(sauve)) {
      sauve.forEach(function (i) {
        if (typeof i === "number" && i >= 0 && i < total) ouverts.add(i);
      });
    }
  } catch (e) {}

  function sauver() {
    try { localStorage.setItem(CLE, JSON.stringify(Array.from(ouverts))); } catch (e) {}
  }

  // ---------- Éléments de la page ----------
  var scene = document.getElementById("scene");
  var flocons = document.getElementById("flocons");
  var sapin = document.getElementById("sapin");
  var voeu = document.getElementById("voeu");
  var conteneur = document.getElementById("cadeaux");
  var compteur = document.getElementById("compteur");
  var sectionFinale = document.getElementById("final");
  var modale = document.getElementById("modale");
  var modaleCarte = document.getElementById("modale-carte");
  var modaleImg = document.getElementById("modale-img");
  var modaleNum = document.getElementById("modale-num");
  var modaleTitre = document.getElementById("modale-titre");
  var modaleTexte = document.getElementById("modale-texte");
  var modaleSignature = document.getElementById("modale-signature");
  var modaleSuivant = document.getElementById("modale-suivant");

  // ---------- Le ciel : flocons qui tombent et petites lueurs ----------
  function creerCiel() {
    if (!flocons) return;
    var largeur = window.innerWidth;
    var hauteur = (scene && scene.clientHeight) || 1000;
    var nb = reduce ? 0 : (largeur < 640 ? 16 : 30);
    for (var i = 0; i < nb; i++) {
      var f = document.createElement("span");
      f.className = "flocon";
      f.style.left = (Math.random() * 100).toFixed(2) + "%";
      f.style.setProperty("--t", (3 + Math.random() * 6).toFixed(1) + "px");
      f.style.setProperty("--o", (0.45 + Math.random() * 0.5).toFixed(2));
      f.style.setProperty("--d", (9 + Math.random() * 12).toFixed(1) + "s");
      f.style.setProperty("--r", (-Math.random() * 20).toFixed(1) + "s");
      f.style.setProperty("--dx", (Math.random() * 70 - 35).toFixed(0) + "px");
      f.style.setProperty("--chute", (hauteur + 80) + "px");
      flocons.appendChild(f);
    }
    var nbL = reduce ? 0 : (largeur < 640 ? 10 : 18);
    for (var j = 0; j < nbL; j++) {
      var l = document.createElement("span");
      l.className = "luciole";
      l.style.left = (4 + Math.random() * 92).toFixed(1) + "%";
      l.style.top = (3 + Math.random() * 55).toFixed(1) + "%";
      l.style.setProperty("--d", (2.6 + Math.random() * 3.2).toFixed(1) + "s");
      l.style.setProperty("--r", (-Math.random() * 4).toFixed(1) + "s");
      flocons.appendChild(l);
    }
  }
  creerCiel();
  window.addEventListener("load", function () {
    if (!flocons || !scene) return;
    var h = scene.clientHeight + 80;
    Array.prototype.forEach.call(flocons.querySelectorAll(".flocon"), function (f) {
      f.style.setProperty("--chute", h + "px");
    });
  });

  // ---------- Étincelles ----------
  function etincelles(x, y, n) {
    if (reduce) return;
    var teintes = ["#EBCB82", "#F6D995", "#FFFFFF", "#E08A82"];
    for (var k = 0; k < n; k++) {
      (function (k) {
        var s = document.createElement("span");
        s.className = "etincelle";
        var angle = Math.random() * Math.PI * 2;
        var dist = 26 + Math.random() * 62;
        s.style.left = (x - 4) + "px";
        s.style.top = (y - 4) + "px";
        s.style.setProperty("--dx", (Math.cos(angle) * dist).toFixed(1) + "px");
        s.style.setProperty("--dy", (Math.sin(angle) * dist - 10).toFixed(1) + "px");
        s.style.background = teintes[k % teintes.length];
        s.style.animationDelay = (Math.random() * 0.06).toFixed(2) + "s";
        document.body.appendChild(s);
        window.setTimeout(function () { s.remove(); }, 950);
      })(k);
    }
  }

  // ---------- Les boules du sapin ----------
  var COULEURS_BOULES = {
    or: ["#F8DD92", "#D9A441", "#A67722"],
    rouge: ["#F29083", "#C4473D", "#8C2721"],
    bleu: ["#93C6D5", "#4E8199", "#2E5668"],
    perle: ["#FFFBF0", "#EADFC8", "#B9A986"],
    rose: ["#F7BAB2", "#D98C86", "#A85E59"],
    prune: ["#C7A1D4", "#8A5A8F", "#5A3760"]
  };
  var boulesEl = [];
  (DATA.boules || []).forEach(function (b, i) {
    var el = document.createElement("button");
    el.type = "button";
    el.className = "boule";
    el.style.left = b.x + "%";
    el.style.top = b.y + "%";
    el.style.setProperty("--retard", (i * 0.7).toFixed(1) + "s");
    var col = COULEURS_BOULES[b.couleur] || COULEURS_BOULES.or;
    el.style.setProperty("--b1", col[0]);
    el.style.setProperty("--b2", col[1]);
    el.style.setProperty("--b3", col[2]);
    el.setAttribute("aria-label", "Boule " + b.mot + " : découvrir le vœu");
    el.addEventListener("click", function () { clicBoule(i, el); });
    sapin.appendChild(el);
    boulesEl.push(el);
  });

  function clicBoule(i, el) {
    var b = DATA.boules[i];
    boulesEl.forEach(function (x, j) { x.classList.toggle("boule--active", j === i); });
    voeu.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = b.mot;
    voeu.appendChild(strong);
    voeu.appendChild(document.createTextNode(" — " + b.voeu));
    voeu.classList.remove("voeu--change");
    void voeu.offsetWidth;
    voeu.classList.add("voeu--change");
    var r = el.getBoundingClientRect();
    etincelles(r.left + r.width / 2, r.top + r.height / 2, 10);
  }

  // ---------- Les cadeaux ----------
  var NOEUD =
    '<svg viewBox="0 0 120 72" aria-hidden="true" focusable="false">' +
      '<path d="M60 40 C46 12 14 4 8 24 C3 43 34 52 60 46 Z"/>' +
      '<path d="M60 40 C74 12 106 4 112 24 C117 43 86 52 60 46 Z"/>' +
      '<path d="M54 49 L34 69 L51 65 Z"/>' +
      '<path d="M66 49 L86 69 L69 65 Z"/>' +
      '<ellipse cx="60" cy="42" rx="11" ry="12"/>' +
    '</svg>';

  var boutons = [];
  (DATA.cadeaux || []).forEach(function (c, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cadeau cadeau--" + (c.couleur || "rouge");
    b.innerHTML =
      '<span class="cadeau__boite" aria-hidden="true">' +
        '<span class="cadeau__corps"></span>' +
        '<span class="cadeau__bande"></span>' +
        '<span class="cadeau__couvercle"></span>' +
        '<span class="cadeau__ruban"></span>' +
        '<span class="cadeau__noeud">' + NOEUD + '</span>' +
        '<span class="cadeau__coche">✓</span>' +
      '</span>' +
      '<span class="cadeau__etiquette">' +
        '<span class="cadeau__nom">Cadeau n° ' + (i + 1) + '</span>' +
        '<span class="cadeau__titre"></span>' +
      '</span>';
    b.querySelector(".cadeau__titre").textContent = c.titre;
    b.addEventListener("click", function () { clicCadeau(i, b); });
    conteneur.appendChild(b);
    boutons.push(b);
  });

  // ---------- État : compteur, coches, message final ----------
  var aCelebrer = false;
  var indexActuel = -1;
  var dernierFocus = null;

  function majEtat() {
    boutons.forEach(function (b, i) {
      var ouvert = ouverts.has(i);
      b.classList.toggle("cadeau--ouvert", ouvert);
      b.setAttribute("aria-label", ouvert
        ? ("Cadeau " + (i + 1) + " ouvert : " + DATA.cadeaux[i].titre + ". Clique pour le relire.")
        : ("Ouvrir le cadeau numéro " + (i + 1)));
    });
    if (compteur) {
      var n = Math.min(ouverts.size, total);
      compteur.innerHTML = "<strong>" + n + "</strong> " + (n > 1 ? "cadeaux ouverts" : "cadeau ouvert") + " sur " + total;
    }
    var complet = total > 0 && ouverts.size >= total;
    if (complet) {
      if (sectionFinale.hidden) {
        sectionFinale.hidden = false;
        sectionFinale.classList.add("final--apparait");
      }
    } else {
      sectionFinale.hidden = true;
      sectionFinale.classList.remove("final--apparait");
    }
  }

  // ---------- La fenêtre d’un cadeau ----------
  function prochainNonOuvert(depuis) {
    for (var k = 1; k <= total; k++) {
      var j = (depuis + k) % total;
      if (!ouverts.has(j)) return j;
    }
    return -1;
  }

  function remplirModale(i) {
    var c = DATA.cadeaux[i];
    indexActuel = i;
    modaleNum.textContent = "Cadeau n° " + (i + 1);
    modaleTitre.textContent = c.titre;
    modaleTexte.textContent = c.texte;
    modaleImg.src = c.image;
    modaleImg.alt = c.alt || "";
    modaleSignature.textContent = c.signature || DATA.signature || "";
    var suivant = prochainNonOuvert(i);
    modaleSuivant.hidden = (suivant === -1);
  }

  function afficherModale(i) {
    remplirModale(i);
    modale.hidden = false;
    document.body.classList.add("modale-ouverte");
  }

  function fermerModale() {
    if (modale.hidden) return;
    modale.hidden = true;
    document.body.classList.remove("modale-ouverte");
    var cible = (indexActuel >= 0 && boutons[indexActuel]) ? boutons[indexActuel] : dernierFocus;
    if (cible && cible.focus) cible.focus();
    if (aCelebrer) {
      aCelebrer = false;
      sectionFinale.classList.remove("final--apparait");
      void sectionFinale.offsetWidth;
      sectionFinale.classList.add("final--apparait");
      window.setTimeout(function () {
        sectionFinale.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      }, 260);
    }
  }

  function clicCadeau(i, bouton) {
    dernierFocus = bouton;
    var dejaOuvert = ouverts.has(i);
    if (dejaOuvert) {
      afficherModale(i);
      var f0 = modale.querySelector(".modale__fermer");
      if (f0) f0.focus();
      return;
    }
    var avant = ouverts.size;
    ouverts.add(i);
    sauver();
    if (avant < total && ouverts.size >= total) aCelebrer = true;
    majEtat();
    bouton.classList.remove("cadeau--secousse");
    void bouton.offsetWidth;
    bouton.classList.add("cadeau--secousse");
    var r = bouton.getBoundingClientRect();
    etincelles(r.left + r.width / 2, r.top + r.height * 0.45, 14);
    window.setTimeout(function () {
      bouton.classList.remove("cadeau--secousse");
      afficherModale(i);
      var f = modale.querySelector(".modale__fermer");
      if (f) f.focus();
    }, reduce ? 0 : 240);
  }

  modale.addEventListener("click", function (ev) {
    var cible = ev.target.closest ? ev.target.closest("[data-fermer]") : null;
    if (cible) fermerModale();
  });

  modaleSuivant.addEventListener("click", function () {
    if (indexActuel < 0) return;
    var j = prochainNonOuvert(indexActuel);
    if (j === -1) return;
    if (!ouverts.has(j)) {
      ouverts.add(j);
      sauver();
      if (ouverts.size >= total) aCelebrer = true;
      majEtat();
    }
    remplirModale(j);
    modaleCarte.scrollTop = 0;
    modaleCarte.style.animation = "none";
    void modaleCarte.offsetWidth;
    modaleCarte.style.animation = "";
    var f = modale.querySelector(".modale__fermer");
    if (f) f.focus();
  });

  document.addEventListener("keydown", function (ev) {
    if (modale.hidden) return;
    if (ev.key === "Escape") {
      ev.preventDefault();
      fermerModale();
      return;
    }
    if (ev.key === "Tab") {
      var focusables = Array.prototype.slice.call(
        modale.querySelectorAll('button:not([hidden]), [href], [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var premier = focusables[0];
      var dernier = focusables[focusables.length - 1];
      if (ev.shiftKey && document.activeElement === premier) {
        ev.preventDefault();
        dernier.focus();
      } else if (!ev.shiftKey && document.activeElement === dernier) {
        ev.preventDefault();
        premier.focus();
      }
    }
  });

  // ---------- Le message final ----------
  var F = DATA.final || {};
  document.getElementById("final-surtitre").textContent = F.surtitre || "";
  document.getElementById("final-titre").textContent = F.titre || "";
  document.getElementById("final-texte").textContent = F.texte || "";
  document.getElementById("final-signature").textContent = F.signature || "";

  var boutonBisou = document.getElementById("bouton-bisou");
  var bisous = 0;
  if (boutonBisou) {
    boutonBisou.addEventListener("click", function () {
      bisous++;
      var r = boutonBisou.getBoundingClientRect();
      var symboles = ["♥", "❥", "♥", "♡", "♥"];
      var teintes = ["#C4473D", "#E08A82", "#D9A441", "#DE9A92"];
      var nb = reduce ? 6 : 22;
      for (var k = 0; k < nb; k++) {
        (function (k) {
          var h = document.createElement("span");
          h.className = "coeur";
          h.textContent = symboles[k % symboles.length];
          h.style.left = (r.left + r.width / 2 + (Math.random() * 56 - 28)) + "px";
          h.style.top = (r.top + r.height * 0.25) + "px";
          h.style.color = teintes[k % teintes.length];
          h.style.fontSize = (18 + Math.random() * 24).toFixed(0) + "px";
          h.style.setProperty("--dx", (Math.random() * 300 - 150).toFixed(0) + "px");
          h.style.setProperty("--dy", (-(55 + Math.random() * 35)).toFixed(0) + "vh");
          h.style.setProperty("--rot", (Math.random() * 70 - 35).toFixed(0) + "deg");
          h.style.setProperty("--dur", (2.4 + Math.random() * 1.4).toFixed(2) + "s");
          h.style.animationDelay = (Math.random() * 0.3).toFixed(2) + "s";
          document.body.appendChild(h);
          window.setTimeout(function () { h.remove(); }, 4800);
        })(k);
      }
      boutonBisou.textContent = bisous >= 3 ? "Encore un bisou ?" : "Un autre bisou";
    });
  }

  // ---------- Au démarrage ----------
  majEtat();
})();
