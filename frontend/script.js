let cart = [];
let total = 0;

function buyProduct(product, price, inputId){

    const qty =
    parseInt(document.getElementById(inputId).value);

    const subtotal = price * qty;

    cart.push(
        `${product} x${qty} = ₱${subtotal}`
    );

    total += subtotal;

    document.getElementById("result").innerHTML =
    `
    ${cart.join("<br>")}
    <hr>
    <h3>Total: ₱${total}</h3>
    `;
}

function checkout(){

    alert(
        "Order Successfully Placed!\nTotal Amount: ₱" + total
    );

    cart = [];
    total = 0;

    document.getElementById("result").innerHTML = "";
}