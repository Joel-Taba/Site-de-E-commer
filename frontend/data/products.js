// ===================================
// E-COMMERCE - PRODUCT DATA
// Product catalog and inventory
// ===================================

const ProductData = {
    products: [
        // HOMME - Men's Collection
        {
            id: 'M001',
            name: 'Chemise Classique Blanche',
            category: 'homme',
            subcategory: 'chemises',
            price: 49.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
                'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80'
            ],
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colors: ['Blanc', 'Bleu Clair'],
            description: 'Chemise classique en coton premium, parfaite pour un look professionnel et élégant.',
            stock: 45,
            featured: true,
            rating: 4.5,
            reviews: 28
        },
        {
            id: 'M002',
            name: 'Jean Slim Noir',
            category: 'homme',
            subcategory: 'pantalons',
            price: 79.99,
            originalPrice: 99.99,
            images: [
                'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
                'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80'
            ],
            sizes: ['28', '30', '32', '34', '36', '38'],
            colors: ['Noir', 'Bleu Foncé'],
            description: 'Jean slim fit en denim stretch pour un confort optimal tout au long de la journée.',
            stock: 32,
            featured: true,
            rating: 4.7,
            reviews: 42
        },
        {
            id: 'M003',
            name: 'Pull Col Rond Marine',
            category: 'homme',
            subcategory: 'pulls',
            price: 59.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
                'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80'
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Marine', 'Gris', 'Noir'],
            description: 'Pull en laine mérinos douce, idéal pour les journées fraîches.',
            stock: 28,
            featured: false,
            rating: 4.3,
            reviews: 19
        },
        {
            id: 'M004',
            name: 'Veste Blazer Grise',
            category: 'homme',
            subcategory: 'vestes',
            price: 149.99,
            originalPrice: 199.99,
            images: [
                'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
                'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80'
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Gris', 'Bleu Marine'],
            description: 'Blazer élégant en laine mélangée, coupe moderne et ajustée.',
            stock: 15,
            featured: true,
            rating: 4.8,
            reviews: 35
        },
        {
            id: 'M005',
            name: 'T-shirt Basique Blanc',
            category: 'homme',
            subcategory: 't-shirts',
            price: 19.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
                'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'
            ],
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colors: ['Blanc', 'Noir', 'Gris', 'Marine'],
            description: 'T-shirt essentiel en coton bio, coupe régulière.',
            stock: 120,
            featured: false,
            rating: 4.6,
            reviews: 89
        },
        {
            id: 'M006',
            name: 'Pantalon Chino Beige',
            category: 'homme',
            subcategory: 'pantalons',
            price: 69.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
                'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80'
            ],
            sizes: ['28', '30', '32', '34', '36'],
            colors: ['Beige', 'Kaki', 'Marine'],
            description: 'Chino confortable en coton stretch, style décontracté chic.',
            stock: 38,
            featured: false,
            rating: 4.4,
            reviews: 24
        },

        // FEMME - Women's Collection
        {
            id: 'F001',
            name: 'Robe Florale Été',
            category: 'femme',
            subcategory: 'robes',
            price: 89.99,
            originalPrice: 119.99,
            images: [
                'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
                'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80'
            ],
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            colors: ['Floral Rose', 'Floral Bleu'],
            description: 'Robe légère à motifs floraux, parfaite pour les beaux jours.',
            stock: 25,
            featured: true,
            rating: 4.9,
            reviews: 56
        },
        {
            id: 'F002',
            name: 'Blouse Soie Crème',
            category: 'femme',
            subcategory: 'hauts',
            price: 79.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80',
                'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80'
            ],
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Crème', 'Noir', 'Rose Poudré'],
            description: 'Blouse élégante en soie naturelle, coupe fluide et féminine.',
            stock: 18,
            featured: true,
            rating: 4.7,
            reviews: 31
        },
        {
            id: 'F003',
            name: 'Jean Taille Haute Bleu',
            category: 'femme',
            subcategory: 'pantalons',
            price: 69.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
                'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80'
            ],
            sizes: ['24', '26', '28', '30', '32'],
            colors: ['Bleu Clair', 'Bleu Foncé', 'Noir'],
            description: 'Jean taille haute en denim stretch, coupe flatteuse.',
            stock: 42,
            featured: false,
            rating: 4.6,
            reviews: 67
        },
        {
            id: 'F004',
            name: 'Cardigan Long Camel',
            category: 'femme',
            subcategory: 'pulls',
            price: 89.99,
            originalPrice: 109.99,
            images: [
                'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
                'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80'
            ],
            sizes: ['S', 'M', 'L'],
            colors: ['Camel', 'Gris', 'Beige'],
            description: 'Cardigan long en maille douce, style cocooning chic.',
            stock: 22,
            featured: true,
            rating: 4.8,
            reviews: 44
        },
        {
            id: 'F005',
            name: 'Jupe Midi Plissée',
            category: 'femme',
            subcategory: 'jupes',
            price: 54.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&q=80',
                'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&q=80'
            ],
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Noir', 'Marine', 'Bordeaux'],
            description: 'Jupe midi plissée, élégante et polyvalente.',
            stock: 35,
            featured: false,
            rating: 4.5,
            reviews: 29
        },
        {
            id: 'F006',
            name: 'Manteau Laine Noir',
            category: 'femme',
            subcategory: 'manteaux',
            price: 199.99,
            originalPrice: 249.99,
            images: [
                'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
                'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80'
            ],
            sizes: ['S', 'M', 'L'],
            colors: ['Noir', 'Camel'],
            description: 'Manteau en laine premium, coupe cintrée et intemporelle.',
            stock: 12,
            featured: true,
            rating: 4.9,
            reviews: 38
        },

        // ENFANT - Children's Collection
        {
            id: 'E001',
            name: 'Ensemble Jogging Enfant',
            category: 'enfant',
            subcategory: 'ensembles',
            price: 39.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
                'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80'
            ],
            sizes: ['4A', '6A', '8A', '10A', '12A'],
            colors: ['Gris', 'Marine', 'Rose'],
            description: 'Ensemble jogging confortable en coton, parfait pour le quotidien.',
            stock: 55,
            featured: true,
            rating: 4.7,
            reviews: 48
        },
        {
            id: 'E002',
            name: 'Robe Princesse Fille',
            category: 'enfant',
            subcategory: 'robes',
            price: 49.99,
            originalPrice: 59.99,
            images: [
                'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80',
                'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80'
            ],
            sizes: ['3A', '4A', '6A', '8A'],
            colors: ['Rose', 'Bleu Ciel', 'Blanc'],
            description: 'Robe de princesse avec tulle et paillettes, pour les occasions spéciales.',
            stock: 28,
            featured: true,
            rating: 4.9,
            reviews: 62
        },
        {
            id: 'E003',
            name: 'T-shirt Imprimé Garçon',
            category: 'enfant',
            subcategory: 't-shirts',
            price: 14.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&q=80',
                'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&q=80'
            ],
            sizes: ['4A', '6A', '8A', '10A', '12A', '14A'],
            colors: ['Bleu', 'Rouge', 'Vert'],
            description: 'T-shirt en coton avec imprimés amusants, résistant au lavage.',
            stock: 85,
            featured: false,
            rating: 4.5,
            reviews: 71
        },
        {
            id: 'E004',
            name: 'Pantalon Cargo Enfant',
            category: 'enfant',
            subcategory: 'pantalons',
            price: 34.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80',
                'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80'
            ],
            sizes: ['4A', '6A', '8A', '10A', '12A'],
            colors: ['Kaki', 'Noir', 'Beige'],
            description: 'Pantalon cargo avec multiples poches, pratique et tendance.',
            stock: 42,
            featured: false,
            rating: 4.4,
            reviews: 33
        },
        {
            id: 'E005',
            name: 'Veste Imperméable Enfant',
            category: 'enfant',
            subcategory: 'vestes',
            price: 59.99,
            originalPrice: 74.99,
            images: [
                'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=800&q=80',
                'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=800&q=80'
            ],
            sizes: ['4A', '6A', '8A', '10A', '12A'],
            colors: ['Jaune', 'Bleu', 'Rouge'],
            description: 'Veste imperméable avec capuche, protection optimale contre la pluie.',
            stock: 36,
            featured: true,
            rating: 4.8,
            reviews: 45
        },
        {
            id: 'E006',
            name: 'Legging Fille Coloré',
            category: 'enfant',
            subcategory: 'pantalons',
            price: 19.99,
            originalPrice: null,
            images: [
                'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80',
                'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80'
            ],
            sizes: ['3A', '4A', '6A', '8A', '10A'],
            colors: ['Rose', 'Violet', 'Noir'],
            description: 'Legging stretch confortable avec motifs colorés.',
            stock: 68,
            featured: false,
            rating: 4.6,
            reviews: 54
        }
    ],

    // Get all products
    getAllProducts() {
        return this.products;
    },

    // Get product by ID
    getProductById(id) {
        return this.products.find(product => product.id === id);
    },

    // Get products by category
    getProductsByCategory(category) {
        return this.products.filter(product => product.category === category);
    },

    // Get featured products
    getFeaturedProducts() {
        return this.products.filter(product => product.featured);
    },

    // Search products
    searchProducts(query) {
        const lowerQuery = query.toLowerCase();
        return this.products.filter(product =>
            product.name.toLowerCase().includes(lowerQuery) ||
            product.description.toLowerCase().includes(lowerQuery) ||
            product.category.toLowerCase().includes(lowerQuery)
        );
    },

    // Filter products
    filterProducts(filters) {
        let filtered = [...this.products];

        if (filters.category && filters.category !== 'all') {
            filtered = filtered.filter(p => p.category === filters.category);
        }

        if (filters.minPrice !== undefined) {
            filtered = filtered.filter(p => p.price >= filters.minPrice);
        }

        if (filters.maxPrice !== undefined) {
            filtered = filtered.filter(p => p.price <= filters.maxPrice);
        }

        if (filters.sizes && filters.sizes.length > 0) {
            filtered = filtered.filter(p =>
                p.sizes.some(size => filters.sizes.includes(size))
            );
        }

        if (filters.colors && filters.colors.length > 0) {
            filtered = filtered.filter(p =>
                p.colors.some(color => filters.colors.includes(color))
            );
        }

        return filtered;
    },

    // Sort products
    sortProducts(products, sortBy) {
        const sorted = [...products];

        switch (sortBy) {
            case 'price-asc':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-desc':
                return sorted.sort((a, b) => b.price - a.price);
            case 'name-asc':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            case 'name-desc':
                return sorted.sort((a, b) => b.name.localeCompare(a.name));
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'newest':
                return sorted.reverse(); // Assuming newer products are at the end
            default:
                return sorted;
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProductData;
}
