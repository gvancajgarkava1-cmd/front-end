 async function loadProducts() {
        const container = document.getElementById('api-data-container');
        try {
            // ვიყენებთ კონკრეტულად ქალის ტანსაცმლის კატეგორიას 
            let response = await fetch("https://fakestoreapi.com/products/category/women's clothing?limit=3");
           
            




            if (!response.ok) throw new Error("Server communication failed");
            
            let data = await response.json();
            
            container.innerHTML = data.map(product => `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.title}" style="width:100%; height:180px; object-fit:contain; margin-bottom:20px; filter: sepia(0.05);">
                    <h3 style="font-size: 0.95rem; color: #2f2e2e; margin-bottom: 10px; font-weight:400; letter-spacing:0.5px; height: 45px; overflow: hidden;">
                        ${product.title.substring(0, 35)}...
                    </h3>
                    <p style="color: #d4a373; font-weight: bold; font-size: 1.1rem;">$${product.price}</p>
                </div>
            `).join('');
            
        } catch (error) {
            container.innerHTML = `<p style="color:#ef4444;">Collection temporarily unavailable: ${error.message}</p>`;
        }
    }
    loadProducts();