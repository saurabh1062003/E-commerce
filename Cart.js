document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
})

function displayCart(){
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");
    let cart=JSON.parse(localStorage.getItem("cart")) || []

    cartContent.innerHTML="";
    let totalBill=0;
    if(cart.length===0){
        cartContent.innerHTML=`<p>Your Cart is Empty.Start Shopping</p>`
        totalPrice.innerHTML="";
    }

    cart.map((product,i)=>{
        totalBill += product.price*80;

        let Elem=document.createElement("div");
        Elem.setAttribute("class","product-info");
        Elem.innerHTML=`
        <div id="img1">
                        <img src="${product.images[0]}" alt="Product Image" />
                    </div>
                    
        <h1>${product.title}</h1>
        <div> <button onClick="RemoveFromCart(${i})">Remove</button></div>
        `;
        cartContent.append(Elem)
    });
    totalPrice.innerHTML=`<h2>${totalBill}</h2>`
}

function RemoveFromCart(index){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart();
}