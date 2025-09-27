
// function getApi() {
//     var xhttp = new XMLHttpRequest();
//     xhttp.onreadystatechange = function () {
//         if (this.readyState == 4 && this.status == 200) {
//             var result = this.responseText; // string
//             var mohamed = JSON.parse(result); // string to array of object
//             var all = mohamed.products;
//     var myText = "";
//     for (var i = 0; i < all.length; i++) {
//         var cartoona = `
//             <div class="col-md-4 text-center mb-5">
//                 <img src=${all[i].images[0]} class="w-100" style="height:350px">
//                 <h4>${all[i].title}</h4>
//                 <h6>${all[i].category}</h6>
//                 <h6>${all[i].rating} of 5</h6>
//                 <h6>${all[i].price}$</h6>
//             </div>
//         `;
//         myText += cartoona;
//     }
//     document.querySelector(".test").innerHTML = myText;
// }
//     }
//     xhttp.open("GET", "https://dummyjson.com/products", true);
//     xhttp.send();
// }
// getApi();

// ----------------------------------------------------------------------------
// ----------------------------------------------------------------------------
// ----------------------------------------------------------------------------

// fetch .then

fetch('https://dummyjson.com/products')
    .then(function (element) {
        return element.json();
    })
    .then(function (mohamed) {
        var all = mohamed.products;
        var myText = "";
        for (var i = 0; i < all.length; i++) {
            var cartoona = `
                    <div class="col-md-4 text-center mb-5">
                        <img src=${all[i].images[0]} class="w-100" style="height:350px">
                        <h4>${all[i].title}</h4>
                        <h6>${all[i].category}</h6>
                        <h6>${all[i].rating} of 5</h6>
                        <h6>${all[i].price}$</h6>
                    </div>
                `;
            myText += cartoona;
        }
        document.querySelector(".test").innerHTML = myText;

    })

