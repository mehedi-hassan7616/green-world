// {status: true, message: 'successfully fetched categories data', categories: Array(10)}categories: (10) [{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]message: "successfully fetched categories data"status: true[[Prototype]]: Object


const loadCategories = () => {

  const url = `https://openapi.programming-hero.com/api/categories
`
fetch(url)
.then((res)=>res.json())
.then((data)=>{
displayCategories(data.categories)

});
};

const loadTrees = () => {
  const url = `https://openapi.programming-hero.com/api/plants   
`
fetch(url)
.then((res)=>res.json())
.then((data)=>displayTrees(data.plants));
};

const loadPlantId = (id) => {
  const url = `https://openapi.programming-hero.com/api/category/${id}`
  fetch(url)
  .then((res)=>res.json())
  .then((data)=>plantType(data.plants));
};

const plantType = (plants) => {
// console.log(plants);
const treeContainer = document.getElementById("tree-container");
const plantType = plants;
treeContainer.innerHTML = "";
  plants.forEach(plant => {
//     const plantType = plant;
// console.log(plantType);
const treeTypeDiv = document.getElementById(`tree-type-id-${plants.id}`);
const div = document.createElement("div");
div.innerHTML = `<div class="bg-base-100 h-100 p-4">

<div class="h-1/2 mx-auto rounded-lg ">
<img src="${plant.image}" alt="${plant.name}" class="w-full h-full object-cover rounded-lg">
</div>
<div class="h-full">
<h2 class="font-bold ">
${plant.name}
    </h2 >
<p class="text-sm">${plant.description}</p>

<div class="card-actions justify-between my-2">
    <div id="tree-type-id-(${plant.id})" class=" badge bg-[#DCFCE7] text-[#15803D]">(${plant.category})</div>
      <div class="">৳ <span>${plant.price}</span></div>
    </div>
<button id="add-cart-${plant.id}" class="btn w-full text-[#Ffffff] bg-[#15803D] rounded-2xl">Add to Cart</button>
</div>

</div>`;
treeContainer.append(div);
  });
};

 const displayTrees = (trees) => {
   const treesContainer = document.getElementById("tree-container");
// console.log(trees);
   treesContainer.innerHTML = "";
   trees.forEach(tree=> {
     const treeName = tree.name;
     const treeImage = tree.image;
    //  const plantType = tree.category;
    //  console.log(plantType);
     const div = document.createElement("div");
     div.innerHTML = `
<div class="bg-base-100 h-100 p-4">

<div class="h-1/2 mx-auto rounded-lg ">
<img src="${treeImage}" alt="${treeName}" class="w-full h-full object-cover rounded-lg">
</div>

<div class="h-full">
<h2 class="font-bold ">
${treeName}
    </h2 >
<p class="text-sm">${tree.description}</p>

<div class="card-actions justify-between my-2">
    <div id="tree-type-id-${tree.id}" class=" badge bg-[#DCFCE7] text-[#15803D]">(${tree.category})</div>
      <div class="">৳ <span>${tree.price}</span></div>
    </div>
<button id="add-cart-${tree.id}" class="btn w-full text-[#Ffffff] bg-[#15803D] rounded-2xl">Add to Cart</button>
</div>
</div>
     `;
     treesContainer.appendChild(div);
   });
 };




const displayCategories = (categories) => {


  const categoriesContainer = document.getElementById("Categories-container");
//  categoriesContainer.addEventListener("click", function(event) {
//    event.preventDefault();
categoriesContainer.innerHTML="";
 categories.forEach(category => {

   const categoriesName =  category.category_name;
// const categoryId =  category.id;


//       console.log(categoryId);
   const div = document.createElement("div");

   div.innerHTML =`<div  class="grid grid-cols-1 gap-5 text-2xl">
    <button onclick="loadPlantId(${category.id})" id="category-${category.id}" class=" p-1 rounded">${categoriesName}</button>
</div>`;
   categoriesContainer.appendChild(div);
});
//  });
};



const cartContainer = document.getElementById("cart-container");
const addToCartButton = document.getElementById("add-to-cart");

cartContainer.innerHTML = "Your Cart";
cartContainer.addEventListener("click", function(event) {
  event.preventDefault();
  // Handle cart item click
const div = document.createElement("div");
div.innerHTML = "Cart Item";
cartContainer.appendChild(div);

});


loadCategories();
loadTrees();
loadPlantId(1);
