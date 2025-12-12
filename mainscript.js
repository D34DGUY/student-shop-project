//array for containing all items

var mainArr = [['ULan Tshirt1','red','its a red T','£39.99','images/tshirt/tshirt1.jpg'],
    ['Ulan Tshirt2','green','its a green T','£39.99','images/tshirt/tshirt2.jpg'],
    ['Ulan Tshirt3','navy blue','its a navy blue T','£39.99','images/tshirt/tshirt3.jpg'],
    ['Ulan Tshirt4','light blue','its a light blue T','£39.99','images/tshirt/tshirt4.jpg'],
    ['Ulan Tshirt5','pink','its a pink T','£39.99','images/tshirt/tshirt5.jpg'],
    ['Ulan Tshirt6','yellow','its a yellow T','£39.99','images/tshirt/tshirt6.jpg'],
    ['Ulan Tshirt7','black','its a black T','£39.99','images/tshirt/tshirt7.jpg'],
    ['Ulan Tshirt8','grey','its a grey T','£39.99','images/tshirt/tshirt8.jpg'],
    ['Ulan Tshirt9','red','its a red T','£39.99','images/tshirt/tshirt9.jpg']];


//function to show all the items in the product page

function productLoop() {
    let output = "";

    for (let index = 0; index < mainArr.length; index++) {
        let item = mainArr[index];

        let name = item[0];
        let color = item[1];
        let desc = item[2];
        let price = item[3];
        let pic = item[4];


        // builds the html structure for each item
        output += `
        <div class="product" id="${index}">
            <a href="javascript:ItemPage(${index})">
                <div class="card">
                    <p class="arrName">${name}</p>
                    <p class="arrColor">${color}</p>
                    <p class="arrDesc">${desc}</p>
                    <p class="arrPrice">${price}</p>
                    <img class="arrPic" src="${pic}">
                </div>
            </a>
            <button class="arrButton" onclick="AddtoCart(${index})">Add to Cart</button>
        </div>`;
    }

    document.getElementById("Main").innerHTML = output;
}


//function to change the page to the item page when an item is clicked
function ItemPage(id) {
    let item = mainArr[id];
    sessionStorage.setItem("clicked", JSON.stringify(item));
    sessionStorage.setItem("itemid", id);
    open("item.html");
}


//function to add items to the cart from the product page
function AddtoCart(id) {
    let item = mainArr[id];
    let name = item[0];

    localStorage.setItem(name, JSON.stringify(item));

    alert("Added " + name);
}

window.onload = productLoop();
