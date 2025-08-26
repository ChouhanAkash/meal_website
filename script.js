let allRecipes = [];   
let recipes = [];      
let currentPage = 1;
const itemsPerPage = 9;

// Fetch Data
const fetchData = async () => {
  try {
    const res = await fetch("https://dummyjson.com/recipes");
    const ans = await res.json();
    allRecipes = ans.recipes.map(r => ({
      ...r,
      price: Math.floor(Math.random() * 20) + 5 
    }));
    recipes = [...allRecipes];
    renderData();
    renderPagination();
  } catch (error) {
    console.error(error.message);
  }
};

// Render Cards
const renderData = () => {
  const container = document.getElementById("card-container");
  container.innerHTML = "";

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedItems = recipes.slice(start, end);

  paginatedItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" class="Image"/>
      <h4 class="head">${item.name}</h4>
      <p class="para">${item.mealType[0] || "Other"}</p>
      <p class="price">Price: $${item.price}</p>
    `;
    container.appendChild(card);
  });
};

// Render Pagination

const renderPagination = () => {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  const totalPages = Math.ceil(recipes.length / itemsPerPage);

  // Prev Button
  const prevBtn = document.createElement("button");
  prevBtn.innerText = "Prev";
  prevBtn.disabled = currentPage === 1;
  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderData();
      renderPagination();
    }
  });
  pagination.appendChild(prevBtn);

  // Page Numbers
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    if (i === currentPage) btn.classList.add("active");

    btn.addEventListener("click", () => {
      currentPage = i;
      renderData();
      renderPagination();
    });

    pagination.appendChild(btn);
  }

  // Next Button
  const nextBtn = document.createElement("button");
  nextBtn.innerText = "Next";
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderData();
      renderPagination();
    }
  });
  pagination.appendChild(nextBtn);
};

// Search
document.querySelector(".Search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  recipes = allRecipes.filter(item =>
    item.name.toLowerCase().includes(value)
  );
  currentPage = 1;
  renderData();
  renderPagination();
});

// Filter by Category
document.querySelector(".selectCategory").addEventListener("change", e => {
  const value = e.target.value;
  if (value === "all") {
    recipes = [...allRecipes];
  } else {
    recipes = allRecipes.filter(item =>
      item.mealType && item.mealType.includes(value)
    );
  }
  currentPage = 1;
  renderData();
  renderPagination();
});

// Sort
document.querySelector(".selectSort").addEventListener("change", e => {
  const value = e.target.value;
  if (value === "name-asc") {
    recipes.sort((a, b) => a.name.localeCompare(b.name));
  } else if (value === "name-desc") {
    recipes.sort((a, b) => b.name.localeCompare(a.name));
  } else if (value === "price-asc") {
    recipes.sort((a, b) => a.price - b.price);
  } else if (value === "price-desc") {
    recipes.sort((a, b) => b.price - a.price);
  }
  currentPage = 1;
  renderData();
  renderPagination();
});

fetchData();
