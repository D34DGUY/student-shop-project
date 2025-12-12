

// function to clear cart
function ClearCart()
{
    localStorage.clear();
    alert("Cleared Cart");
    console.log("cleared cart");
    location.reload();
}

// function to display cart items
function getItemsfromLocalStorage() {
    var doc = document.getElementById("CartItems");
    var total = 0;
    

    // clear any existing content
    doc.innerHTML = ""; 
    

    // loop through localStorage items
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        var item = JSON.parse(localStorage[key]);

        // get price
        var priceString = item[3];
        var price = parseFloat(priceString.replace(/[^0-9.]/g, ''));

        total += price;

        // show item
        doc.innerHTML += 
            "<div class='CartItem'>" +
                "<p class='carrName'>" + item[0] + "</p>" +
                "<p class='carrColor'>" + item[1] + "</p>" +
                "<p class='carrDesc'>" + item[2] + "</p>" +
                "<p class='carrPrice'>" + item[3] + "</p>" +
                "<img class='carrPic' src='" + item[4] + "'>" +
            "</div>";
    }
    
    // show total at bottom
    doc.innerHTML += "<h3>Total: " + total.toFixed(2) + " pound</h3>";
}

window.onload = getItemsfromLocalStorage;

