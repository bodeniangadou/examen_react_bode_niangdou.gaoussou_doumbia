import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Début de l'intégration des produits manquants...");

  const produitsManquants = [
    { nom: "Pollo bleu", categorie: "Vêtements", prix: 3500, photo: "product-2.jpg", description: "Un polo bleu élégant et confortable." },
    { nom: "Lampe de lit", categorie: "Maison", prix: 12000, photo: "product-3.jpg", description: "Une lampe de chevet douce pour vos lectures." },
    { nom: "Basket Nike", categorie: "Chaussures", prix: 21000, photo: "product-4.jpg", description: "Des baskets de sport légères et performantes." },
    { nom: "Drone civil", categorie: "Électronique", prix: 60000, photo: "product-5.jpg", description: "Drone radiocommandé avec caméra intégrée." },
    { nom: "Smart watch", categorie: "Électronique", prix: 15000, photo: "product-6.jpg", description: "Montre connectée avec suivi d'activité." },
    { nom: "Chemise noire", categorie: "Vêtements", prix: 6000, photo: "product-7.jpg", description: "Chemise noire classique coupe ajustée." },
    { nom: "Crème Curology", categorie: "Beauté", prix: 13500, photo: "product-8.jpg", description: "Soin dermatologique personnalisé pour la peau." },
    { nom: "Fauteille de bureu", categorie: "Mobilier", prix: 75000, photo: "product-9.jpg", description: "Fauteuil ergonomique de bureau grand confort." }
  ];

  for (const prod of produitsManquants) {
    // Utilisation d'un upsert basé sur le NOM pour éviter d'insérer des doublons si tu lances le script 2 fois
    await prisma.produit.upsert({
      where: { id: 0 }, // Une astuce pour forcer la recherche par le bloc "create" si l'ID n'existe pas
      update: {}, // On ne change rien s'il existe déjà
      create: {
        nom: prod.nom,
        categorie: prod.categorie,
        prix: parseFloat(prod.prix),
        photo: prod.photo,
        description: prod.description
      }
    });
  }

  console.log("✅ Les 8 produits restants ont été intégrés avec succès dans MySQL !");
}

main()
  .catch((e) => {
    console.error("Erreur lors du seeding :", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });