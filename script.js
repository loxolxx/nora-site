let panier = JSON.parse(localStorage.getItem("panier")) || [];

function ajouterAuPanier(nom, prix) {
  panier.push({ nom, prix });
  localStorage.setItem("panier", JSON.stringify(panier));
  alert(nom + " ajouté au panier 🛒");
  afficherPanier();
}

function supprimerDuPanier(index) {
  panier.splice(index, 1);
  localStorage.setItem("panier", JSON.stringify(panier));
  afficherPanier();
}

function viderPanier() {
  localStorage.removeItem("panier");
  panier = [];
  afficherPanier();
}

function afficherPanier() {
  const liste = document.getElementById("liste-panier");
  const totalElement = document.getElementById("total");

  if (!liste) return;

  liste.innerHTML = "";
  let total = 0;

  panier.forEach((item, index) => {
    total += item.prix;

    liste.innerHTML += `
      <li>
        ${item.nom} - ${item.prix} €
        <button onclick="supprimerDuPanier(${index})">❌</button>
      </li>
    `;
  });

  totalElement.textContent = total + " €";
}

document.addEventListener("DOMContentLoaded", afficherPanier);