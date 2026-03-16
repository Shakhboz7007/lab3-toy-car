// Lab 3 - Toy Car Constructor

function ToyCar(
  brand,
  model,
  year,
  color,
  scale,
  price,
  sku,
  material,
  category,
  freeWheeling,
  openableDoors,
  openableTrunk,
  stock,
  limitedEdition,
  owner
) {
  this.brand = brand;
  this.model = model;
  this.year = year;
  this.color = color;
  this.scale = scale;
  this.price = price;
  this.sku = sku;
  this.material = material;
  this.category = category;
  this.freeWheeling = freeWheeling;
  this.openableDoors = openableDoors;
  this.openableTrunk = openableTrunk;
  this.stock = stock;
  this.limitedEdition = limitedEdition;
  this.owner = owner;

  this.getDescription = function () {
    return `${this.year} ${this.brand} ${this.model} in ${this.color} color, scale ${this.scale}.`;
  };

  this.changePrice = function (newPrice) {
    if (newPrice > 0) {
      this.price = newPrice;
    }
  };

  this.toggleLimitedEdition = function () {
    this.limitedEdition = !this.limitedEdition;
  };
}

let featuredCar = null;
let altTheme = false;

const output = document.getElementById("carOutput");
const ownerInput = document.getElementById("ownerInput");
const priceInput = document.getElementById("priceInput");
const createBtn = document.getElementById("createBtn");
const changePriceBtn = document.getElementById("changePriceBtn");
const toggleEditionBtn = document.getElementById("toggleEditionBtn");
const themeBtn = document.getElementById("themeBtn");

function renderCar() {
  if (!featuredCar) {
    output.innerHTML = "<p>No car created yet.</p>";
    return;
  }

  output.innerHTML = `
    <div class="car-card ${altTheme ? "alt-theme" : ""}">
      <h3 class="car-title">${featuredCar.brand} ${featuredCar.model}</h3>
      <div class="car-details">
        <p><span class="highlight">Description:</span> ${featuredCar.getDescription()}</p>
        <p><span class="highlight">SKU:</span> ${featuredCar.sku}</p>
        <p><span class="highlight">Category:</span> ${featuredCar.category}</p>
        <p><span class="highlight">Material:</span> ${featuredCar.material}</p>
        <p><span class="highlight">Scale:</span> ${featuredCar.scale}</p>
        <p><span class="highlight">Color:</span> ${featuredCar.color}</p>
        <p><span class="highlight">Price:</span> $${featuredCar.price.toFixed(2)}</p>
        <p><span class="highlight">Free Wheeling:</span> ${featuredCar.freeWheeling ? "Yes" : "No"}</p>
        <p><span class="highlight">Openable Doors:</span> ${featuredCar.openableDoors ? "Yes" : "No"}</p>
        <p><span class="highlight">Openable Trunk:</span> ${featuredCar.openableTrunk ? "Yes" : "No"}</p>
        <p><span class="highlight">Stock:</span> ${featuredCar.stock}</p>
        <p><span class="highlight">Limited Edition:</span> ${featuredCar.limitedEdition ? "Yes" : "No"}</p>
        <p><span class="highlight">Owner:</span> ${featuredCar.owner}</p>
      </div>
      <div class="note">
        This toy car card was created using a JavaScript constructor and object instance.
      </div>
    </div>
  `;
}

createBtn.addEventListener("click", function () {
  const ownerName = ownerInput.value.trim() || "Shakhboz Soliev";

  featuredCar = new ToyCar(
    "Audi",
    "R8 V10 Plus",
    2015,
    "Red",
    "1/24",
    12.99,
    "31513",
    "Diecast Metal",
    "Sports Car",
    true,
    true,
    true,
    8,
    false,
    ownerName
  );

  renderCar();
});

changePriceBtn.addEventListener("click", function () {
  if (!featuredCar) {
    alert("Please create the car first.");
    return;
  }

  const newPrice = parseFloat(priceInput.value);
  if (isNaN(newPrice) || newPrice <= 0) {
    alert("Enter a valid price.");
    return;
  }

  featuredCar.changePrice(newPrice);
  renderCar();
});

toggleEditionBtn.addEventListener("click", function () {
  if (!featuredCar) {
    alert("Please create the car first.");
    return;
  }

  featuredCar.toggleLimitedEdition();
  renderCar();
});

themeBtn.addEventListener("click", function () {
  if (!featuredCar) {
    alert("Please create the car first.");
    return;
  }

  altTheme = !altTheme;
  renderCar();
});

renderCar();