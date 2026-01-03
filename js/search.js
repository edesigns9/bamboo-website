document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    console.log('Search script initialized', { searchInput, searchResults, productsCount: typeof products !== 'undefined' ? products.length : 'undefined' });

    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        if (query === '') {
            searchResults.innerHTML = '<div class="text-zinc-500 text-center py-8">Start typing to search for products...</div>';
            return;
        }

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

        console.log(`Found ${filteredProducts.length} results for "${query}"`);

        if (filteredProducts.length === 0) {
            searchResults.innerHTML = '<div class="text-zinc-500 text-center py-8">No products found matching your search.</div>';
            return;
        }

        searchResults.innerHTML = filteredProducts.map(product => `
            <div class="flex items-center space-x-4 p-4 hover:bg-stone-50 rounded-2xl transition-colors cursor-pointer" onclick="window.location.href='product-details.html?id=${product.id}'">
                <img src="${product.image}" alt="${product.name}" class="w-16 h-16 object-cover rounded-xl">
                <div class="flex-1">
                    <h4 class="font-semibold text-zinc-900">${product.name}</h4>
                    <p class="text-sm text-zinc-600">${product.category}</p>
                    <p class="text-lg font-bold text-green-700">$${product.price}</p>
                </div>
            </div>
        `).join('');
    });
});
