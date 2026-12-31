const donationForm =
    document.getElementById("donationForm");

donationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let donor =
        document.getElementById("donor").value;

    let food =
        document.getElementById("foodName").value;

    let quantity =
        document.getElementById("quantity").value;

    let location =
        document.getElementById("location").value;

    let foodList =
        document.getElementById("foodList");

    let card = document.createElement("div");

    card.className = "food-card";

    let title = document.createElement("h3");
    title.textContent = food;

    let qty = document.createElement("p");
    qty.textContent = "Quantity: " + quantity;

    let place = document.createElement("p");
    place.textContent = "Location: " + location;

    let donorName = document.createElement("p");
    donorName.textContent = "Donor: " + donor;

    card.append(title, qty, place, donorName);

    foodList.appendChild(card);

    document.getElementById("message").textContent =
        "Thank you! Your food donation was added successfully.";

    donationForm.reset();
});

function requestFood(foodName) {
    alert("Your request for " + foodName +
          " has been noted!");
}

// Search food
document.getElementById("search")
.addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(function(card) {

        let foodText = card.textContent.toLowerCase();

        if (foodText.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
});