// Script to generate 100 products
// Run this in Node.js to generate the products array

const products = [];
let idCounter = 1;

// Unsplash image collections
const unsplashImages = {
    homme_chemise: ['photo-1602810318383-e386cc2a3ccf', 'photo-1596755094514-f87e34085b2c', 'photo-1620012253295-c15cc3e65df4'],
    homme_jean: ['photo-1542272604-787c3835535d', 'photo-1604176354204-9268737828e4'],
    homme_pull: ['photo-1620799140408-edc6dcb6d633', 'photo-1576566588028-4147f3842f27'],
    homme_veste: ['photo-1594938298603-c8148c4dae35', 'photo-1551028719-00167b16eac5'],
    homme_tshirt: ['photo-1521572163474-6864f9cf17ab', 'photo-1583743814966-8936f5b7be1a'],
    homme_pantalon: ['photo-1473966968600-fa801b869a1a', 'photo-1624378439575-d8705ad7ae80'],
    femme_robe: ['photo-1572804013309-59a88b7e92f1', 'photo-1595777457583-95e059d581b8'],
    femme_blouse: ['photo-1485968579580-b6d095142e6e', 'photo-1564257577-1f5b3d6c6d5e'],
    femme_jean: ['photo-1541099649105-f69ad21f3246', 'photo-1582418702059-97ebafb35d09'],
    femme_pull: ['photo-1434389677669-e08b4cac3105', 'photo-1583743814966-8936f5b7be1a'],
    femme_jupe: ['photo-1583496661160-fb5886a0aaaa', 'photo-1594633313593-bab3825d0caf'],
    femme_manteau: ['photo-1539533018447-63fcce2678e3', 'photo-1591047139829-d91aecb6caea'],
    enfant_ensemble: ['photo-1519238263530-99bdd11df2ea', 'photo-1503944583220-79d8926ad5e2'],
    enfant_robe: ['photo-1518831959646-742c3a14ebf7', 'photo-1519689680058-324335c77eba'],
    enfant_tshirt: ['photo-1503944583220-79d8926ad5e2', 'photo-1622445275463-afa2ab738c34'],
    enfant_pantalon: ['photo-1622290291468-a28f7a7dc6a8', 'photo-1503454537195-1dcabb73ffb9'],
    enfant_veste: ['photo-1514090458221-65bb69cf63e6', 'photo-1519689680058-324335c77eba']
};

function getImage(category, subcategory) {
    const key = `${category}_${subcategory.replace(/[^a-z]/g, '')}`;
    const images = unsplashImages[key] || ['photo-1523381210434-271e8be1f52b'];
    const randomImg = images[Math.floor(Math.random() * images.length)];
    return `https://images.unsplash.com/${randomImg}?w=800&q=80`;
}

function randomPrice(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min) + 0.99;
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function randomRating() {
    return (Math.random() * 1.5 + 3.5).toFixed(1);
}

// Product templates
const productTemplates = {
    homme: {
        chemises: ['Chemise Oxford', 'Chemise Lin', 'Chemise Denim', 'Chemise Carreaux', 'Chemise Rayée', 'Chemise Slim Fit', 'Chemise Regular'],
        pantalons: ['Jean Slim', 'Chino', 'Pantalon Cargo', 'Jean Regular', 'Pantalon Jogging', 'Jean Straight', 'Pantalon Costume'],
        pulls: ['Pull Col Rond', 'Pull Col V', 'Cardigan', 'Sweat-shirt', 'Pull Col Roulé', 'Pull Laine', 'Gilet'],
        vestes: ['Blazer', 'Veste Jean', 'Bomber', 'Parka', 'Veste Cuir', 'Blouson', 'Veste Costume'],
        'tshirts': ['T-shirt Basique', 'T-shirt Imprimé', 'Polo', 'T-shirt Rayé', 'Débardeur', 'T-shirt Logo', 'T-shirt Sport']
    },
    femme: {
        robes: ['Robe Florale', 'Robe Midi', 'Robe Longue', 'Robe Cocktail', 'Robe Chemise', 'Robe Soirée', 'Robe Casual'],
        hauts: ['Blouse Soie', 'Top Dentelle', 'Chemisier', 'Crop Top', 'Tunique', 'Top Satin', 'Chemise Femme'],
        pantalons: ['Jean Taille Haute', 'Pantalon Large', 'Jean Skinny', 'Pantalon Cigarette', 'Legging', 'Jean Mom', 'Pantalon Fluide'],
        pulls: ['Cardigan Long', 'Pull Cachemire', 'Gilet', 'Pull Mohair', 'Sweat', 'Pull Oversize', 'Cardigan Court'],
        jupes: ['Jupe Midi', 'Jupe Crayon', 'Jupe Plissée', 'Jupe Longue', 'Mini Jupe', 'Jupe Évasée', 'Jupe Portefeuille'],
        manteaux: ['Manteau Laine', 'Trench', 'Doudoune', 'Manteau Long', 'Veste Tailleur', 'Manteau Court', 'Parka Femme']
    },
    enfant: {
        ensembles: ['Ensemble Jogging', 'Ensemble Sport', 'Pyjama', 'Ensemble Été', 'Survêtement', 'Ensemble Casual', 'Ensemble Fête'],
        robes: ['Robe Princesse', 'Robe Été', 'Robe Cérémonie', 'Robe Casual', 'Robe Tulle', 'Robe Fleurie', 'Robe Coton'],
        'tshirts': ['T-shirt Imprimé', 'T-shirt Uni', 'Polo Enfant', 'T-shirt Sport', 'Débardeur', 'T-shirt Personnage', 'T-shirt Rayé'],
        pantalons: ['Pantalon Cargo', 'Jean Enfant', 'Jogging', 'Short', 'Legging', 'Pantalon Sport', 'Jean Slim Enfant'],
        vestes: ['Veste Imperméable', 'Blouson', 'Gilet', 'Sweat à Capuche', 'Veste Polaire', 'Doudoune Enfant', 'Veste Sport']
    }
};

const colors = {
    homme: ['Blanc', 'Noir', 'Bleu Marine', 'Gris', 'Beige', 'Kaki', 'Bordeaux', 'Bleu Clair'],
    femme: ['Blanc', 'Noir', 'Rose', 'Bleu', 'Rouge', 'Vert', 'Beige', 'Violet', 'Camel', 'Crème'],
    enfant: ['Bleu', 'Rose', 'Rouge', 'Vert', 'Jaune', 'Violet', 'Gris', 'Blanc', 'Orange']
};

const sizes = {
    homme: {
        chemises: ['S', 'M', 'L', 'XL', 'XXL'],
        pantalons: ['28', '30', '32', '34', '36', '38'],
        default: ['S', 'M', 'L', 'XL', 'XXL']
    },
    femme: {
        pantalons: ['24', '26', '28', '30', '32'],
        default: ['XS', 'S', 'M', 'L', 'XL']
    },
    enfant: {
        default: ['3A', '4A', '6A', '8A', '10A', '12A']
    }
};

// Generate products
['homme', 'femme', 'enfant'].forEach(category => {
    const subcategories = Object.keys(productTemplates[category]);

    subcategories.forEach(subcategory => {
        const templates = productTemplates[category][subcategory];
        const productsPerTemplate = Math.ceil(33 / (subcategories.length * templates.length));

        templates.forEach((template, idx) => {
            for (let i = 0; i < productsPerTemplate && idCounter <= 100; i++) {
                const hasDiscount = Math.random() > 0.7;
                const price = randomPrice(15, 200);
                const originalPrice = hasDiscount ? price * (1 + Math.random() * 0.4 + 0.2) : null;

                const productSizes = sizes[category][subcategory] || sizes[category].default;
                const productColors = colors[category].slice(0, randomInt(2, 4));

                const product = {
                    id: `${category.charAt(0).toUpperCase()}${String(idCounter).padStart(3, '0')}`,
                    name: `${template} ${['Premium', 'Classique', 'Moderne', 'Élégant', 'Confort'][i % 5]}`,
                    category,
                    subcategory,
                    price: parseFloat(price.toFixed(2)),
                    originalPrice: originalPrice ? parseFloat(originalPrice.toFixed(2)) : null,
                    images: [
                        getImage(category, subcategory),
                        getImage(category, subcategory)
                    ],
                    sizes: productSizes,
                    colors: productColors,
                    description: `${template} de qualité supérieure, parfait pour toutes les occasions. Matière premium et coupe soignée.`,
                    stock: randomInt(5, 150),
                    featured: Math.random() > 0.85,
                    rating: parseFloat(randomRating()),
                    reviews: randomInt(5, 120)
                };

                products.push(product);
                idCounter++;
            }
        });
    });
});

console.log(`Generated ${products.length} products`);
console.log(JSON.stringify(products, null, 2));
