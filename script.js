// ===== 1. Réglages =====
const TELEPHONE = "213555123456"; // ← votre numéro WhatsApp (213 + numéro sans le 0)

// ===== 2. Les produits =====
const produits = [
  { id: 1, nom: "Manteau en laine camel", cat: "Vestes", prix: 16900, img: "manteau-camel", badge: "Nouveau", desc: "Manteau droit en laine mélangée, doublure satinée, deux poches à rabat. La pièce chic de l’hiver." },
  { id: 2, nom: "Bomber kaki", cat: "Vestes", prix: 9900, ancien: 12400, img: "bomber-kaki", badge: "-20 %", desc: "Bomber léger avec col, poignets et bas en côte. Fermeture éclair métal, deux poches latérales." },
  { id: 3, nom: "Veste en jean brut", cat: "Vestes", prix: 8900, img: "veste-jean", desc: "Denim épais 14 oz, coupe classique, boutons métal et deux poches poitrine à rabat." },
  { id: 4, nom: "Sweat à capuche gris chiné", cat: "Sweats", prix: 5900, img: "sweat-gris", badge: "Best-seller", desc: "Molleton gratté 350 g, poche kangourou, cordons plats. Coupe légèrement ample." },
  { id: 5, nom: "Chemise en lin sable", cat: "Chemises", prix: 5200, img: "chemise-lin", desc: "100 % lin lavé, très respirant. Se porte fermée ou ouverte sur un t-shirt." },
  { id: 6, nom: "Chemise oxford bleu ciel", cat: "Chemises", prix: 4900, img: "chemise-oxford", desc: "Coton oxford, col classique, poche poitrine. Parfaite pour le bureau." },
  { id: 7, nom: "Polo piqué marine", cat: "T-shirts", prix: 3800, img: "polo-marine", desc: "Maille piquée en coton, col et patte deux boutons. L’indispensable." },
  { id: 8, nom: "T-shirt oversize noir", cat: "T-shirts", prix: 2900, img: "tshirt-noir", badge: "Nouveau", desc: "Coton épais 240 g, épaules tombantes, col côtelé. Ne se déforme pas au lavage." },
  { id: 9, nom: "T-shirt essentiel blanc", cat: "T-shirts", prix: 2500, img: "tshirt-blanc", desc: "Coton peigné, coupe droite. Le basique à avoir en plusieurs exemplaires." },
  { id: 10, nom: "Jean slim brut", cat: "Pantalons", prix: 5500, img: "jean-brut", desc: "Denim stretch confortable, coupe slim, lavage brut foncé." },
  { id: 11, nom: "Chino beige", cat: "Pantalons", prix: 4800, ancien: 5600, img: "chino-beige", badge: "-15 %", desc: "Sergé de coton, coupe droite ajustée. Va avec tout, de la chemise au sweat." },
  { id: 12, nom: "Baskets en cuir blanches", cat: "Accessoires", prix: 7900, img: "baskets-blanches", tailles: ["40", "41", "42", "43", "44", "45"], desc: "Cuir lisse, semelle cousue, doublure respirante. Minimalistes et faciles à porter." },
  { id: 13, nom: "Casquette noire brodée", cat: "Accessoires", prix: 1900, img: "casquette-noire", tailles: ["Unique"], desc: "Coton sergé, logo brodé, attache réglable à l’arrière." },
];
const categories = ["Tout", "T-shirts", "Chemises", "Sweats", "Vestes", "Pantalons", "Accessoires"];
const wilayas = ["Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra", "Béchar", "Blida", "Bouira", "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Sétif", "Saïda", "Skikda", "Sidi Bel Abbès", "Annaba", "Guelma", "Constantine", "Médéa", "Mostaganem", "M’Sila", "Mascara", "Ouargla", "Oran", "El Bayadh", "Illizi", "Bordj Bou Arréridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued", "Khenchela", "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent", "Ghardaïa", "Relizane", "Timimoun", "Bordj Badji Mokhtar", "Ouled Djellal", "Béni Abbès", "In Salah", "In Guezzam", "Touggourt", "Djanet", "El M’Ghair", "El Meniaa"];

let panier = [];          // les articles choisis
let catChoisie = "Tout";  // le filtre actif
let produitActuel = null; // le produit ouvert
let tailleChoisie = "";
let quantite = 1;

// Petites fonctions utiles
const $ = (id) => document.getElementById(id);
const prixDA = (n) => n.toLocaleString("fr-FR") + " DA";
const lienWA = (message) => "https://wa.me/" + TELEPHONE + "?text=" + encodeURIComponent(message);

// ===== 3. Afficher une carte produit =====
function carte(p) {
  let badge = p.badge ? `<span class="badge ${p.ancien ? "promo" : ""}">${p.badge}</span>` : "";
  let ancien = p.ancien ? `<s>${prixDA(p.ancien)}</s>` : "";
  return `
    <div class="carte" onclick="location.hash='produit-${p.id}'">
      <div class="carte-img">${badge}<img src="images/${p.img}.svg" alt="${p.nom}"><span class="ajout-rapide">Voir l’article</span></div>
      <h3>${p.nom}</h3>
      <p class="cat-nom">${p.cat}</p>
      <p class="prix">${prixDA(p.prix)} ${ancien}</p>
    </div>`;
}

// ===== 4. La boutique et ses filtres =====
function afficherBoutique() {
  let texte = $("recherche").value.toLowerCase();
  let liste = produits.filter(p => catChoisie === "Tout" || p.cat === catChoisie);
  liste = liste.filter(p => p.nom.toLowerCase().includes(texte));
  if ($("tri").value === "prix-croissant") liste.sort((a, b) => a.prix - b.prix);
  if ($("tri").value === "prix-decroissant") liste.sort((a, b) => b.prix - a.prix);

  $("produits").innerHTML = liste.map(carte).join("");
  $("resultat").textContent = liste.length + " article(s)";
  $("aucun").style.display = liste.length === 0 ? "block" : "none";
  $("filtre-cats").innerHTML = categories.map(c =>
    `<button class="${c === catChoisie ? "actif" : ""}" onclick="choisirCat('${c}')">${c}</button>`).join("");
}
function choisirCat(c) { catChoisie = c; afficherBoutique(); }
$("recherche").addEventListener("input", afficherBoutique);
$("tri").addEventListener("change", afficherBoutique);

// ===== 5. La fiche produit =====
function ouvrirProduit(id) {
  let p = produits.find(x => x.id === id);
  if (!p) return;
  produitActuel = p; tailleChoisie = ""; quantite = 1;
  $("p-img").src = "images/" + p.img + ".svg";
  $("p-cat").textContent = p.cat;
  $("p-nom").textContent = p.nom;
  $("p-prix").textContent = prixDA(p.prix);
  $("p-ancien").textContent = p.ancien ? prixDA(p.ancien) : "";
  $("p-desc").textContent = p.desc;
  $("p-qte").textContent = 1;
  $("p-erreur").style.display = "none";
  let tailles = p.tailles || ["S", "M", "L", "XL", "XXL"];
  $("p-tailles").innerHTML = tailles.map(t => `<button onclick="choisirTaille(this, '${t}')">${t}</button>`).join("");
  if (tailles.length === 1) choisirTaille($("p-tailles").firstChild, tailles[0]);
  $("similaires").innerHTML = produits.filter(x => x.cat === p.cat && x.id !== p.id).concat(produits.filter(x => x.cat !== p.cat)).slice(0, 4).map(carte).join("");
  majCommandeDirecte();
}
function choisirTaille(bouton, t) {
  tailleChoisie = t;
  document.querySelectorAll("#p-tailles button").forEach(b => b.classList.remove("choisie"));
  bouton.classList.add("choisie");
  $("p-erreur").style.display = "none";
  majCommandeDirecte();
}
$("plus").onclick = () => { quantite++; $("p-qte").textContent = quantite; majCommandeDirecte(); };
$("moins").onclick = () => { if (quantite > 1) quantite--; $("p-qte").textContent = quantite; majCommandeDirecte(); };

$("ajouter").onclick = () => {
  if (tailleChoisie === "") { $("p-erreur").style.display = "block"; return; }
  let deja = panier.find(a => a.id === produitActuel.id && a.taille === tailleChoisie);
  if (deja) deja.qte += quantite;
  else panier.push({ id: produitActuel.id, nom: produitActuel.nom, prix: produitActuel.prix, img: produitActuel.img, taille: tailleChoisie, qte: quantite });
  majCompteur();
  message("✓ " + produitActuel.nom + " ajouté au panier");
};

// Commander un seul article, sans passer par le panier
function majCommandeDirecte() {
  let p = produitActuel;
  $("commande-directe").href = lienWA(`Bonjour NOMAD 👋\nJe veux commander :\n• ${p.nom} — taille ${tailleChoisie || "?"} × ${quantite} = ${prixDA(p.prix * quantite)}\nMerci de me contacter pour la livraison.`);
}
$("commande-directe").addEventListener("click", (e) => {
  if (tailleChoisie === "") { e.preventDefault(); $("p-erreur").style.display = "block"; }
});

// ===== 6. Le panier et la commande =====
function majCompteur() { $("compteur").textContent = panier.reduce((s, a) => s + a.qte, 0); }

function afficherPanier() {
  $("lignes").innerHTML = panier.map((a, i) => `
    <div class="ligne">
      <img src="images/${a.img}.svg" alt="${a.nom}">
      <div><h3>${a.nom}</h3><p>Taille ${a.taille} · ${prixDA(a.prix)}</p><button class="suppr" onclick="supprimer(${i})">Retirer</button></div>
      <div class="qte"><button onclick="changerQte(${i}, -1)">−</button><span>${a.qte}</span><button onclick="changerQte(${i}, 1)">+</button></div>
      <span class="montant">${prixDA(a.prix * a.qte)}</span>
    </div>`).join("");
  $("panier-vide").style.display = panier.length === 0 ? "block" : "none";
  majTotaux();
}
function changerQte(i, n) {
  panier[i].qte += n;
  if (panier[i].qte < 1) panier.splice(i, 1);
  majCompteur(); afficherPanier();
}
function supprimer(i) { panier.splice(i, 1); majCompteur(); afficherPanier(); }

function totaux() {
  let sousTotal = panier.reduce((s, a) => s + a.prix * a.qte, 0);
  let livraison = Number(document.querySelector("input[name=mode]:checked").value);
  return { sousTotal, livraison, total: sousTotal + livraison };
}
function majTotaux() {
  let t = totaux();
  $("sous-total").textContent = prixDA(t.sousTotal);
  $("livraison").textContent = prixDA(t.livraison);
  $("total").textContent = prixDA(t.total);
}
document.querySelectorAll("input[name=mode]").forEach(r => r.addEventListener("change", majTotaux));
$("wilaya").innerHTML = wilayas.map((w, i) => `<option>${String(i + 1).padStart(2, "0")} - ${w}</option>`).join("");
$("wilaya").value = "25 - Constantine";

// Le message envoyé sur WhatsApp
function messageCommande() {
  let t = totaux();
  let mode = t.livraison === 600 ? "à domicile" : "bureau de livraison";
  let lignes = panier.map((a, i) => `${i + 1}. ${a.nom} — taille ${a.taille} × ${a.qte} = ${prixDA(a.prix * a.qte)}`).join("\n");
  return `Bonjour NOMAD 👋\nNouvelle commande :\n\n${lignes}\n\nSous-total : ${prixDA(t.sousTotal)}\nLivraison (${mode}) : ${prixDA(t.livraison)}\nTOTAL : ${prixDA(t.total)}\n\nNom : ${$("nom").value}\nTéléphone : ${$("tel").value}\nWilaya : ${$("wilaya").value}\nAdresse : ${$("adresse").value}`;
}

$("envoyer").addEventListener("click", (e) => {
  let incomplet = $("nom").value.trim() === "" || $("tel").value.trim() === "" || $("adresse").value.trim() === "";
  if (incomplet || panier.length === 0) { e.preventDefault(); $("f-erreur").style.display = "block"; return; }
  $("f-erreur").style.display = "none";
  $("envoyer").href = lienWA(messageCommande()); // le lien s'ouvre dans WhatsApp
  $("recap").textContent = messageCommande();
  setTimeout(() => { location.hash = "merci"; }, 300);
});

// ===== 7. L'accueil =====
$("categories").innerHTML = categories.slice(1).map(c => {
  let p = produits.find(x => x.cat === c);
  return `<div class="cat" onclick="catChoisie='${c}'; location.hash='boutique'"><img src="images/${p.img}.svg" alt="${c}"><span>${c}</span></div>`;
}).join("");
$("nouveautes").innerHTML = [8, 1, 4, 12].map(id => carte(produits.find(p => p.id === id))).join("");
$("wa-flottant").href = lienWA("Bonjour NOMAD 👋 J’ai une question.");
$("num-affiche").textContent = "+" + TELEPHONE;

// Liens "Vestes" du menu et de l'accueil : ouvrent la boutique filtrée
document.querySelectorAll("[data-cat]").forEach(a => a.addEventListener("click", () => { catChoisie = a.dataset.cat; afficherBoutique(); }));

// ===== 8. Changer de page selon l'adresse (#boutique, #panier…) =====
function changerPage() {
  let nom = location.hash.replace("#", "") || "accueil";
  if (nom.startsWith("produit-")) { ouvrirProduit(Number(nom.split("-")[1])); nom = "produit"; }
  if (nom === "boutique") afficherBoutique();
  if (nom === "panier") afficherPanier();
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  ($("page-" + nom) || $("page-accueil")).classList.add("active");
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", changerPage);
changerPage();

// Petit message en bas de l'écran
function message(texte) {
  let t = document.createElement("div");
  t.className = "toast"; t.textContent = texte;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("visible"), 10);
  setTimeout(() => { t.classList.remove("visible"); setTimeout(() => t.remove(), 400); }, 2200);
}
