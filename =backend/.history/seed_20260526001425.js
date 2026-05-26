import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Début du peuplement de la base de données...");

  // On nettoie d'abord pour éviter les doublons si tu relances le script
  // Décommente la ligne suivante si tu veux vider la table produit avant :
  // await prisma.produit.deleteMany({});

  const produits = [
    { id: 1, nom: "Appareil photo Canon", prix: 35000, image: "img/products/product-1.jpg" },
    { id: 2, nom: "Pollo bleu", prix: 3500, image: "img/products/product-2.jpg" },
    { id: 3, nom: "Lampe de lit", prix: 12000, image: "img/products/product-3.jpg" },
    { id: 4, nom: "Basket Nike", prix: 21000, image: "img/products/product-4.jpg" },
    { id: 5, nom: "Drone civil", prix: 60000, image: "img/products/product-5.jpg" },
    { id: 6, nom: "Smart watch", prix: 15000, image: "img/products/product-6.jpg" },
    { id: 7, nom: "Chemise noire", prix: 6000, image: "img/products/product-7.jpg" },
    { id: 8, nom: "Crème Curology", prix: 13500, image: "img/products/product-8.jpg" },
    { id: 9, nom: "Fauteille de bureu", prix: 75000, image: "img/products/product-9.jpg" }
  ];

  for (const prod of produits) {
    await prisma.produit.upsert({
      where: { id: prod.id },
      update: {
        nom: prod.nom,
        prix: prod.prix,
        image: prod.image
      },
      create: {
        id: prod.id,
        nom: prod.nom,
        prix: prod.prix,
        image: prod.image
      }
    });
  }

  console.log("✅ Les 9 produits ont été intégrés avec succès dans MySQL !");
}

main()
  .catch((e) => {
    console.error("Erreur lors du seeding :", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });