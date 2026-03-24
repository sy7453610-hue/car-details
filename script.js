const carDatabase = {
  "tesla model s": {
    name: "Tesla Model S",
    company: "Tesla",
    price: "$90,000",
    speed: "250 km/h",
    fuel: "Electric",
    image: "https://cdn.motor1.com/images/mgl/0AN2b/s1/tesla-model-s.jpg"
  },
  "bmw m3": {
    name: "BMW M3",
    company: "BMW",
    price: "$70,000",
    speed: "290 km/h",
    fuel: "Petrol",
    image: "https://cdn.motor1.com/images/mgl/BEooX/s1/2021-bmw-m3.jpg"
  },
  "audi r8": {
    name: "Audi R8",
    company: "Audi",
    price: "$150,000",
    speed: "330 km/h",
    fuel: "Petrol",
    image: "https://cdn.motor1.com/images/mgl/8xW7v/s1/audi-r8.jpg"
  }
};

function searchCar() {
  const input = document.getElementById("carInput").value.toLowerCase();
  const resultDiv = document.getElementById("result");

  if (carDatabase[input]) {
    const car = carDatabase[input];
    resultDiv.innerHTML = `
      <div class="card">
        <img src="${car.image}" alt="${car.name}">
        <h2>${car.name}</h2>
        <p><strong>Company:</strong> ${car.company}</p>
        <p><strong>Price:</strong> ${car.price}</p>
        <p><strong>Top Speed:</strong> ${car.speed}</p>
        <p><strong>Fuel Type:</strong> ${car.fuel}</p>
      </div>
    `;
  } else {
    resultDiv.innerHTML = "<p>Car not found in database</p>";
  }
}