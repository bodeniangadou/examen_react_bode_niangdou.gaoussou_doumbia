import React from 'react'

export default function BadgeProduit({produit}) {
    let produits = [
    {
        'id': 1,
        'nom': 'Appareil photo Canon', 
        'categorie': 'Electronique', 
        'prix': 35000, 
        'photo': 'product-1.jpg',
        'description': 'L\'appareil photo Canon... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 2,
        'nom': 'Pollo bleu', 
        'categorie': 'Habits-Mode', 
        'prix': 10000, 
        'photo': 'product-2.jpg',
        'description': 'Le pollo bleu... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 3,
        'nom': 'Lampe de lit', 
        'categorie': 'Meuble', 
        'prix': 25000, 
        'photo': 'product-3.jpg',
        'description': 'La lampe de lit... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 4,
        'nom': 'Basket Nike', 
        'categorie': 'Habits-Mode', 
        'prix': 15000, 
        'photo': 'product-4.jpg',
        'description': 'Le basket nike... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 5,
        'nom': 'Drone civil', 
        'categorie': 'Electronique', 
        'prix': 50000, 
        'photo': 'product-5.jpg',
        'description': 'Le drone civil... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 6,
        'nom': 'Smart watch', 
        'categorie': 'Electronique', 
        'prix': 30000, 
        'photo': 'product-6.jpg',
        'description': 'Le smart watch... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 7,
        'nom': 'Chemise noire', 
        'categorie': 'Habits-Mode', 
        'prix': 6000, 
        'photo': 'product-7.jpg',
        'description': 'La chemise noire... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 8,
        'nom': 'Crème Curology', 
        'categorie': 'Cosmétique', 
        'prix': 13500, 
        'photo': 'product-8.jpg',
        'description': 'La crème Curology... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 9,
        'nom': 'Fauteille de bureu', 
        'categorie': 'Meuble', 
        'prix': 75000, 
        'photo': 'product-9.jpg',
        'description': 'Le fauteille... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    }
]
  return (
    {
        prod
    }
      <div className="produit-badge">
                        <div className="produit-image">
                            <img src={image} alt="image appareil" />
                        </div>
                        <div className="produit-details">
                            <h2>Appareil photo Canon</h2>
                            <h3>35000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="1">+Panier</button>
                            <button className="details-btn" id="1">Détails</button>
                        </div>
    </div>
  )
}
