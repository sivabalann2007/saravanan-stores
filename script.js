// ========================================
// PRODUCT DATA
// ========================================

const products = [

    {
        id: 1,
        name: "Tomato",
        tamil: "தக்காளி",
        category: "Vegetables",
        tamilCategory: "காய்கறிகள்",
        price: 40,
        icon: "🍅"
    },

    {
        id: 2,
        name: "Potato",
        tamil: "உருளைக்கிழங்கு",
        category: "Vegetables",
        tamilCategory: "காய்கறிகள்",
        price: 35,
        icon: "🥔"
    },

    {
        id: 3,
        name: "Onion",
        tamil: "வெங்காயம்",
        category: "Vegetables",
        tamilCategory: "காய்கறிகள்",
        price: 45,
        icon: "🧅"
    },

    {
        id: 4,
        name: "Rice",
        tamil: "அரிசி",
        category: "Groceries",
        tamilCategory: "மளிகை பொருட்கள்",
        price: 60,
        icon: "🍚"
    },

    {
        id: 5,
        name: "Sugar",
        tamil: "சர்க்கரை",
        category: "Groceries",
        tamilCategory: "மளிகை பொருட்கள்",
        price: 50,
        icon: "🧂"
    },

    {
        id: 6,
        name: "Cooking Oil",
        tamil: "சமையல் எண்ணெய்",
        category: "Groceries",
        tamilCategory: "மளிகை பொருட்கள்",
        price: 150,
        icon: "🫗"
    },

    {
        id: 7,
        name: "Tea Powder",
        tamil: "தேயிலை தூள்",
        category: "Groceries",
        tamilCategory: "மளிகை பொருட்கள்",
        price: 120,
        icon: "☕"
    },

    {
        id: 8,
        name: "Soap",
        tamil: "சோப்பு",
        category: "Groceries",
        tamilCategory: "மளிகை பொருட்கள்",
        price: 40,
        icon: "🧼"
    },

    {
        id: 9,
        name: "Toothpaste",
        tamil: "பற்பசை",
        category: "Groceries",
        tamilCategory: "மளிகை பொருட்கள்",
        price: 90,
        icon: "🪥"
    },

    {
        id: 10,
        name: "Milk",
        tamil: "பால்",
        category: "Milk",
        tamilCategory: "பால்",
        price: 30,
        icon: "🥛"
    },

    {
        id: 11,
        name: "Curd",
        tamil: "தயிர்",
        category: "Milk",
        tamilCategory: "பால்",
        price: 35,
        icon: "🥣"
    },

    {
        id: 12,
        name: "Biscuits",
        tamil: "பிஸ்கட்",
        category: "Snacks",
        tamilCategory: "தின்பண்டங்கள்",
        price: 20,
        icon: "🍪"
    },

    {
        id: 13,
        name: "Chips",
        tamil: "சிப்ஸ்",
        category: "Snacks",
        tamilCategory: "தின்பண்டங்கள்",
        price: 20,
        icon: "🍟"
    },

    {
        id: 14,
        name: "Cow Feed",
        tamil: "மாட்டுத் தீவனம்",
        category: "Cow Feed",
        tamilCategory: "மாட்டுத் தீவனம்",
        price: 500,
        icon: "🐄"
    },

    {
        id: 15,
        name: "Cement",
        tamil: "சிமெண்ட்",
        category: "Cement",
        tamilCategory: "சிமெண்ட்",
        price: 450,
        icon: "🧱"
    },

    {
        id: 16,
        name: "Jute Bag",
        tamil: "சணல் பை",
        category: "Jute Bags",
        tamilCategory: "சணல் பைகள்",
        price: 50,
        icon: "👜"
    },

    {
        id: 17,
        name: "Mobile Recharge",
        tamil: "மொபைல் ரீசார்ஜ்",
        category: "Recharge",
        tamilCategory: "ரீசார்ஜ்",
        price: 199,
        icon: "📱"
    },

    {
        id: 18,
        name: "Gaming Top-Up",
        tamil: "கேமிங் டாப்-அப்",
        category: "Gaming",
        tamilCategory: "கேமிங்",
        price: 100,
        icon: "🎮"
    }

];



// ========================================
// CURRENT LANGUAGE
// ========================================

let currentLanguage = "en";



// ========================================
// DISPLAY PRODUCTS
// ========================================

function displayProducts(productList = products) {

    const container =
        document.getElementById("product-container");


    container.innerHTML = "";


    if (productList.length === 0) {

        container.innerHTML = `

            <div style="
                grid-column: 1 / -1;
                text-align:center;
                padding:50px;
            ">

                <h3>
                    No products found
                </h3>

            </div>

        `;

        return;
    }


    productList.forEach(product => {


        const card =
            document.createElement("div");


        card.className =
            "product-card";


        const productName =
            currentLanguage === "ta"
                ? product.tamil
                : product.name;


        const category =
            currentLanguage === "ta"
                ? product.tamilCategory
                : product.category;


        const storeText =
            currentLanguage === "ta"
                ? "கடையில் கிடைக்கும்"
                : "Available in store";


        card.innerHTML = `

            <div class="product-image">

                ${product.icon}

            </div>


            <div class="product-info">

                <h3>
                    ${productName}
                </h3>


                <p class="category-name">

                    ${category}

                </p>


                <p class="price">

                    ₹${product.price}

                </p>


                <p class="store-only">

                    🏪 ${storeText}

                </p>

            </div>

        `;


        container.appendChild(card);

    });

}



// ========================================
// SEARCH PRODUCTS
// ========================================

function searchProducts() {

    const search =
        document
            .getElementById("search")
            .value
            .toLowerCase();


    const filtered =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(search)

            ||

            product.tamil
                .toLowerCase()
                .includes(search)

            ||

            product.category
                .toLowerCase()
                .includes(search)

            ||

            product.tamilCategory
                .toLowerCase()
                .includes(search)

        );


    displayProducts(filtered);

}



// ========================================
// FILTER CATEGORY
// ========================================

function filterCategory(category) {

    const filtered =
        products.filter(
            product =>
                product.category === category
        );


    displayProducts(filtered);


    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}



// ========================================
// OPEN SIDE MENU
// ========================================

function openMenu() {

    document
        .getElementById("side-menu")
        .classList
        .add("active");


    document
        .getElementById("menu-overlay")
        .classList
        .add("active");

}



// ========================================
// CLOSE SIDE MENU
// ========================================

function closeMenu() {

    document
        .getElementById("side-menu")
        .classList
        .remove("active");


    document
        .getElementById("menu-overlay")
        .classList
        .remove("active");

}



// ========================================
// CHANGE LANGUAGE
// ========================================

function changeLanguage(language) {

    currentLanguage = language;


    const elements =
        document.querySelectorAll("[data-en]");


    elements.forEach(element => {

        if (language === "ta") {

            element.innerText =
                element.getAttribute("data-ta");

        }

        else {

            element.innerText =
                element.getAttribute("data-en");

        }

    });


    localStorage.setItem(
        "saravananLanguage",
        language
    );


    displayProducts();

}



// ========================================
// LOAD SAVED LANGUAGE
// ========================================

const savedLanguage =
    localStorage.getItem(
        "saravananLanguage"
    );


if (savedLanguage) {

    currentLanguage =
        savedLanguage;

}



// ========================================
// START WEBSITE
// ========================================

displayProducts();