console.log("La boutique démarre");
import "./style.css";
type Produit = {
  id: number;
  nom: string;
  prix: number;
  categorie: string;
};

type LignePanier = {
  produit: Produit;
  quantite: number;
};
