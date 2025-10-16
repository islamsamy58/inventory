let productj = localStorage.getItem('products');
let products = JSON.parse(productj);
let table = document.querySelector('table tbody');
let productindextoedit = null;

//add modal
let modal = document.querySelector('#modal')
let productname = document.querySelector('#productname');
let productprice = document.querySelector('#productprice');
let productqty = document.querySelector('#productqty');
//edit modal
let modal2 = document.querySelector('#modal2')
let productname2 = document.querySelector('#productname2');
let productprice2 = document.querySelector('#productprice2');
let productqty2 = document.querySelector('#productqty2');

let showproducts = () => {
    table.innerHTML = '';
    products.forEach((el, index) => {
        let row = `
<tr>
<th>${index+1}</th>
<th>${el.name}</th>
<th>${el.price}</th>
<th>${el.qty}</th>
<th>
<div class="col-12 d-flex align-items-center justify-content-center">
<button onclick= "removephone(${index})" class="btn btn-danger">delete</button>
<button onclick= "openmodal2(${index})" class="btn btn-warning">edit</button>
</div>
</th>
</tr>
`
        table.innerHTML += row;
    });
};

let removephone = (index) => {
    swal
        .fire({
            icon: 'question',
            title: 'are you shure ?',
            text: 'the item well be deleted for ever',
            confirmButtonText: `yes , deleted`,
            showDenyButton: true,
            denyButtonText: `no , not now`,
        })
        .then((result) => {
            if (result.isConfirmed) {
                products.splice(index, 1);
                localStorage.setItem('products', JSON.stringify(products)); 
                showproducts();
            }
        });
};

let openmodal = () => {
    modal.classList.replace('d-none', 'd-flex');
};
let closemodal = () => {
    modal.classList.replace('d-flex', 'd-none');
};
let openmodal2 = (index) => {
    productindextoedit =index;
    let phonetoedit = products[index];
    productname2.value = phonetoedit.name;
    productprice2.value = phonetoedit.price;
    productqty2.value = phonetoedit.qty;
    modal2.classList.replace('d-none', 'd-flex');
};

let editphone = () => {
let newphoneobj ={
    name : productname2.value,
    price : +productprice2.value,
    qty : +productqty2.value,
};
products[productindextoedit]= newphoneobj;
localStorage.setItem('products', JSON.stringify(products));
closemodal2();
showproducts();
swal.fire({
        icon: 'success',
        text: 'editid success'
    });
};

let closemodal2 = () => {
    modal2.classList.replace('d-flex', 'd-none');
};

let addnewphone = () => {
    let newphone = {
        name: productname.value,
        price: +productprice.value,
        qty: +productqty.value,
    }
    productname.value = '';
    productprice.value = '';
    productqty.value = '';
    products.push(newphone);
    closemodal();
    localStorage.setItem('products',JSON.stringify(products));
    showproducts();
    swal.fire({
        icon: 'success',
        text: 'new product added'
    });
};

