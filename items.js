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


//function to change the content of the page based on the clicked item

function ChangeTitle() {

    let temp = JSON.parse(sessionStorage.getItem("clicked"));

    let id = sessionStorage.getItem("itemid");

    document.getElementById("title").innerHTML = temp[0];


    // build HTML for product display
    document.getElementById("itemsMain").innerHTML =
    '<div class="ItemProduct">' +
        '<div class="DescPic">' +
            '<img class="itemPic" src="' + temp[4] + '">' +
        '</div>' +

        '<div class="Desc">' +
            '<h3 class="itemName">' + temp[0] + '</h3>' +
            '<p class="itemColor">' + temp[1] + '</p>' +
            '<p class="itemDesc">' + temp[2] + '</p>' +
            '<p class="itemPrice">' + temp[3] + '</p>' +
        '</div>' +

        '<button class="itempageBtn" onclick="AddtoCartFromItemPage(' + id + ')">' +
            'Add to Cart' +
        '</button>' +
    '</div>';
}


// function to add item to the cart page
function AddtoCartFromItemPage(id) {

    let temp = mainArr[id];
    let name = temp[0];

    localStorage.setItem(name, JSON.stringify(temp));

    alert("Added " + name);
}

window.onload = ChangeTitle;
