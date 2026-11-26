

// const link = document.getElementsByTagName("a")
// console.log(link)

// const arr = ["Home","Menu","About Us","Our story","Blog","contact"];
// for(i = 0; i < link.length; i++){
//     link[i].textContent = arr[i];
// }

const navbar = document.getElementsByClassName("nav-links")
console.log(navbar)


// Select the main section
const bestsellerSection = document.querySelector(".bestsellers");


// 1. Create Bestseller Heading
const bestsellerHeading = document.createElement("div");
bestsellerHeading.className = "bestseller-heading";

const heading = document.createElement("h1");
heading.textContent = "Our Bestsellers";

const viewAllBtn = document.createElement("button");
viewAllBtn.textContent = "View All";

bestsellerHeading.append(heading, viewAllBtn);


// 2. Create Bestseller Cards Container
const bestsellerCards = document.createElement("div");
bestsellerCards.className = "bestseller-cards";


// 3. Product Data
const products = [
    {
        image: "/assets/images/cupcake.jpg",
        name: "Chocolate Cupcake",
        price: "$2.50"
    },
    {
        image: "/assets/images/cheesecake.jpg",
        name: "Chocolate Cupcake",
        price: "$2.50"
    },
    {
        image: "/assets/images/brownie.jpg",
        name: "Chocolate Cupcake",
        price: "$2.50"
    },
    {
        image: "/assets/images/doughnut.jpg",
        name: "Chocolate Cupcake",
        price: "$2.50"
    }
];


// 4. Function to Create a Product Card
function createCard(product) {

    const card = document.createElement("div");
    card.className = "bestseller-card-1";

    // Product Image
    const image = document.createElement("img");
    image.src = product.image;

    // Product Details Container
    const cardDetails = document.createElement("div");
    cardDetails.className = "bestseller-cards-details";

    // Product Content
    const cardContent = document.createElement("div");
    cardContent.className = "best-seller-card-content";

    const productName = document.createElement("h1");
    productName.textContent = product.name;

    const productPrice = document.createElement("h2");
    productPrice.textContent = product.price;

    cardContent.append(productName, productPrice);

    // Shopping Cart Icon
    const detailsIcon = document.createElement("div");
    detailsIcon.className = "bestseller-details-icon";

    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined";
    icon.textContent = "shopping_cart";

    detailsIcon.append(icon);

    // Combine Product Details
    cardDetails.append(cardContent, detailsIcon);

    // Combine Image and Details
    card.append(image, cardDetails);

    return card;
}


// 5. Render All Product Cards
products.forEach((product) => {
    const card = createCard(product);
    bestsellerCards.append(card);
});


// 6. Add Everything to the Main Section
bestsellerSection.append(bestsellerHeading, bestsellerCards);