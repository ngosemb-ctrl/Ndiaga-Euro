// Product Data
const products = [
    // Category 1: Smartphones
    {
        id: 1,
        catId: 'cat-1',
        name: 'iPhone 15 Pro Max',
        description: 'Le summum de la technologie mobile. Titane de qualité aérospatiale, puce A17 Pro ultra-puissante et système photo pro révolutionnaire.',
        price: 1150000,
        images: [
            'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800'
        ]
    },
    {
        id: 2,
        catId: 'cat-1',
        name: 'Samsung Galaxy S23 Ultra',
        description: 'Repoussez les limites de la créativité. Appareil photo 200 Mpx, stylet S Pen intégré et écran Dynamic AMOLED 2X à 120Hz.',
        price: 850000,
        images: [
            'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1673323089737-02422501e523?auto=format&fit=crop&q=80&w=800'
        ]
    },
    {
        id: 3,
        catId: 'cat-1',
        name: 'Google Pixel 8 Pro',
        description: 'L intelligence artificielle au service de votre smartphone. Le meilleur de Google pour la photo et une expérience Android pure.',
        price: 750000,
        images: [
            'https://images.unsplash.com/photo-1696426375095-92751e18bc25?auto=format&fit=crop&q=80&w=800'
        ]
    },
    // Category 2: Ordinateurs
    {
        id: 4,
        catId: 'cat-2',
        name: 'MacBook Pro M3 Max',
        description: 'La puissance à l état pur. L ordinateur portable le plus avancé au monde pour les flux de travail les plus exigeants.',
        price: 2450000,
        images: [
            'https://images.unsplash.com/photo-1517336714460-d35ed3723793?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1611186871348-b1ec696e5237?auto=format&fit=crop&q=80&w=800'
        ]
    },
    {
        id: 5,
        catId: 'cat-2',
        name: 'Dell XPS 15',
        description: 'Équilibre parfait entre puissance et élégance. Écran InfinityEdge 4K et finitions en fibre de carbone.',
        price: 1650000,
        images: [
            'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800'
        ]
    },
    {
        id: 6,
        catId: 'cat-2',
        name: 'ASUS ROG Zephyrus G14',
        description: 'Le PC gaming ultraportable le plus puissant. Performances monstres dans un boîtier compact de 14 pouces.',
        price: 1450000,
        images: [
            'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&q=80&w=800'
        ]
    },
    // Category 3: Téléviseurs
    {
        id: 7,
        catId: 'cat-3',
        name: 'Sony A95L Bravia XR OLED',
        description: 'Le summum du réalisme. Technologie QD-OLED pour une luminosité et des couleurs inégalées.',
        price: 1950000,
        images: [
            'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800'
        ]
    },
    {
        id: 8,
        catId: 'cat-3',
        name: 'LG C3 OLED Evo',
        description: 'La référence absolue du gaming TV. Noirs parfaits, contrastes infinis et fluidité exceptionnelle.',
        price: 1250000,
        images: [
            'https://images.unsplash.com/photo-1552284041-9494399e53e4?auto=format&fit=crop&q=80&w=800'
        ]
    },
    {
        id: 9,
        catId: 'cat-3',
        name: 'Samsung S95C QD-OLED',
        description: 'Design ultra-fin et couleurs vibrantes. Profitez d une expérience cinéma immersive chez vous.',
        price: 1450000,
        images: [
            'https://images.unsplash.com/photo-1601944115164-219ec599b794?auto=format&fit=crop&q=80&w=800'
        ]
    }
];

const categoryNames = {
    'cat-1': 'Smartphones',
    'cat-2': 'Ordinateurs',
    'cat-3': 'Téléviseurs'
};

// App Logic
const app = {
    currentCategory: null,
    cart: [],

    init() {
        this.loadCart();
        lucide.createIcons();
    },

    loadCart() {
        const savedCart = localStorage.getItem('ndiaga_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
        this.updateCartBadge();
    },

    saveCart() {
        localStorage.setItem('ndiaga_cart', JSON.stringify(this.cart));
        this.updateCartBadge();
    },

    updateCartBadge() {
        const badge = document.getElementById('cart-count');
        badge.textContent = this.cart.length;
        badge.style.display = this.cart.length > 0 ? 'flex' : 'none';
    },

    showPage(pageId) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        if (pageId.startsWith('cat-')) {
            this.renderCategory(pageId);
            document.getElementById('category-view').classList.add('active');
        } else {
            document.getElementById(pageId).classList.add('active');
        }
        
        window.scrollTo(0, 0);
        lucide.createIcons();
    },

    renderCategory(catId) {
        this.currentCategory = catId;
        const filteredProducts = products.filter(p => p.catId === catId);
        
        const titleElement = document.getElementById('category-title');
        titleElement.textContent = categoryNames[catId];

        const gridElement = document.getElementById('product-grid');
        gridElement.innerHTML = filteredProducts.map(p => this.createProductCard(p)).join('');
    },

    createProductCard(product) {
        return `
            <div class="glass product-card">
                <img src="${product.images[0]}" alt="${product.name}" class="product-img">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price">${product.price.toLocaleString()} FCFA</div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-glass" style="flex: 1; padding: 0.8rem;" onclick="app.showDetails(${product.id})">Détails</button>
                        <button class="btn btn-primary" style="flex: 1; padding: 0.8rem;" onclick="app.addToCart(${product.id})">Ajouter</button>
                    </div>
                </div>
            </div>
        `;
    },

    showDetails(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const modalDetails = document.getElementById('modal-details');
        modalDetails.innerHTML = `
            <div class="modal-gallery">
                ${product.images.map(img => `<img src="${img}" alt="${product.name}">`).join('')}
            </div>
            <div class="modal-info">
                <h2 style="font-size: 2.5rem; margin-bottom: 1.5rem;">${product.name}</h2>
                <div class="price">${product.price.toLocaleString()} FCFA</div>
                <p style="color: #94a3b8; font-size: 1.1rem; margin: 2rem 0; line-height: 1.8;">
                    ${product.description}
                </p>
                <div style="display: flex; gap: 1rem; margin-top: 3rem;">
                    <button class="btn btn-primary" onclick="app.addToCart(${product.id})">Ajouter au panier</button>
                    <button class="btn btn-glass" onclick="app.closeModal()">Fermer</button>
                </div>
            </div>
        `;

        document.getElementById('modal').classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    closeModal() {
        document.getElementById('modal').classList.remove('active');
        if (!document.getElementById('cart-modal').classList.contains('active')) {
            document.body.style.overflow = 'auto';
        }
    },

    addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            this.cart.push(product);
            this.saveCart();
            this.closeModal();
            this.showCart();
        }
    },

    removeFromCart(index) {
        this.cart.splice(index, 1);
        this.saveCart();
        this.renderCart();
    },

    showCart() {
        this.renderCart();
        document.getElementById('cart-modal').classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    closeCart() {
        document.getElementById('cart-modal').classList.remove('active');
        document.body.style.overflow = 'auto';
    },

    renderCart() {
        const cartItems = document.getElementById('cart-items');
        const cartFooter = document.getElementById('cart-footer');
        const cartTotal = document.getElementById('cart-total');

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #94a3b8; padding: 2rem;">Votre panier est vide.</p>';
            cartFooter.style.display = 'none';
        } else {
            cartItems.innerHTML = this.cart.map((item, index) => `
                <div class="cart-item">
                    <img src="${item.images[0]}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">${item.price.toLocaleString()} FCFA</div>
                    </div>
                    <div class="remove-item" onclick="app.removeFromCart(${index})">
                        <i data-lucide="trash-2" style="width: 18px;"></i>
                    </div>
                </div>
            `).join('');
            
            const total = this.cart.reduce((sum, item) => sum + item.price, 0);
            cartTotal.textContent = `${total.toLocaleString()} FCFA`;
            cartFooter.style.display = 'block';
            lucide.createIcons();
        }
    }
};

// Initialize
app.init();
