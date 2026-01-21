document.addEventListener('DOMContentLoaded', () => {
    // 1. Basculement entre Grille et Liste
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const productContainer = document.getElementById('productContainer');

    if (gridViewBtn && listViewBtn && productContainer) {
        gridViewBtn.addEventListener('click', () => {
            productContainer.classList.remove('list-view');
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
        });

        listViewBtn.addEventListener('click', () => {
            productContainer.classList.add('list-view');
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
        });
    }

    // 2. Filtrage par Catégorie
    const categoryFilter = document.getElementById('categoryFilter');
    const productItems = document.querySelectorAll('.product-item');
    const viewAllBtn = document.getElementById('viewAllBtn');

    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            const selectedCategory = e.target.value;

            productItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (selectedCategory === 'all' || itemCategory === selectedCategory) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
        if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
        const categoryFilter = document.getElementById('categoryFilter');

        if (categoryFilter) {
            categoryFilter.value = 'all';

            // 👉 on déclenche la MÊME logique que le select
            categoryFilter.dispatchEvent(new Event('change'));
        }
    });
    }



    // 3. Gestion du Panier
    const cartTableBody = document.getElementById('cartTableBody');
    const cartTotal = document.getElementById('cartTotal');
    const cartSubtotal = document.getElementById('cartSubtotal'); // optionnel
    const cartCount = document.getElementById('cartCount');       // badge dans navbar
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    let cart = [];

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            const price = parseFloat(button.getAttribute('data-price'));

            addToCart(name, price);

            // Feedback visuel (check + couleur temporaire)
            const originalText = button.innerHTML;
            button.innerHTML = '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            button.style.backgroundColor = '#926951';
            button.style.color = 'white';

            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.backgroundColor = '';
                button.style.color = '';
            }, 1000);
        });
    });

    function addToCart(name, price) {
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, quantity: 1 });
        }
        updateCartUI();
    }

    function updateCartUI() {
        // Mise à jour du compteur dans la navbar
        if (cartCount) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
        }

        // Panier vide
        if (cart.length === 0) {
            cartTableBody.innerHTML = '<tr><td colspan="5" class="text-center py-5 text-muted">Votre panier est vide</td></tr>';
            if (cartTotal) cartTotal.textContent = '0,00DT';
            if (cartSubtotal) cartSubtotal.textContent = '0,00DT';
            return;
        }

        // Remplissage du tableau
        cartTableBody.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="d-flex align-items-center gap-3">
                        <div class="bg-light rounded-3" style="width: 60px; height: 60px;"></div>
                        <span class="fw-bold">${item.name}</span>
                    </div>
                </td>
                <td>${item.price.toFixed(2)} DT</td>
                <td>
                    <div class="d-flex align-items-center gap-2">
                        <button class="btn btn-sm btn-light rounded-circle" onclick="changeQty(${index}, -1)">-</button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="btn btn-sm btn-light rounded-circle" onclick="changeQty(${index}, 1)">+</button>
                    </div>
                </td>
                <td class="fw-bold">${itemTotal.toFixed(2)} DT</td>
                <td>
                    <button class="btn btn-link text-danger p-0" onclick="removeItem(${index})">
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </td>
            `;
            cartTableBody.appendChild(row);
        });

        // Mise à jour des totaux (en DT pour rester cohérent avec le site)
        const formattedTotal = total.toFixed(2) + ' DT';
        if (cartTotal) cartTotal.textContent = formattedTotal;
        if (cartSubtotal) cartSubtotal.textContent = formattedTotal;
    }

    // Fonctions globales pour les boutons dynamiques
    window.changeQty = (index, delta) => {
        cart[index].quantity += delta;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        updateCartUI();
    };

    window.removeItem = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

        // 4. Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Optionnel : tu peux récupérer les valeurs pour un feedback plus personnalisé
            const name = document.getElementById('contactName').value.trim();
            let message = 'Thank you for your message!';
            if (name) {
                message = `Thank you, ${name}! Your message has been sent. We'll get back to you soon.`;
            } else {
                message = 'Thank you! Your message has been sent. We ll reply shortly.';
            }
            
            alert(message);
            contactForm.reset();
        });
    }

        // 5. Clique sur les cartes "Explore by Room" → filtre + descend à produits
    document.querySelectorAll('a[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            // e.preventDefault(); // Pas besoin : on veut quand même descendre avec href="#produits"

            const filterValue = link.getAttribute('data-filter');
            const categoryFilter = document.getElementById('categoryFilter');

            if (categoryFilter) {
                categoryFilter.value = filterValue;
                
                // Déclenche manuellement l'événement change pour appliquer le filtre
                categoryFilter.dispatchEvent(new Event('change'));
            }
        });
    });
    
}

});