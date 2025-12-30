let photoInput = document.getElementById('photoInput');
let photoImg = document.getElementById('photoImg');
var nameInput = document.getElementById('nameInput');
var priceInput = document.getElementById('priceInput');
var typeInput = document.getElementById('typeInput');
var desInput = document.getElementById('desInput');
var tbody = document.getElementById('tbody');
var searchInput= document.getElementById('searchInput');
var addBtn = document.getElementById('addBtn');
let delBtn =document.getElementById('delBtn')
var updateBtn = document.getElementById('updateBtn');
var alertName = document.getElementById('alertName');
var alertPrice = document.getElementById('alertPrice');
var alertType = document.getElementById('alertType');
var alertDes = document.getElementById('alertDes');
let imageBase64 = "";
var prolist = [];
if(localStorage.getItem("products") != null){
    prolist = JSON.parse(localStorage.getItem("products"));
    display();
}
var index;
// console.log(prolist);

function addProduct(){
    if(validationname()&&validationprice()&&validationtype()&&validationdes()){
    var product = {
      name: nameInput.value,
      price: priceInput.value,
      type: typeInput.value,
      des: desInput.value,
      imge:imageBase64,
    };
    Swal.fire({
  title: "Drag me!",
  icon: "success",
  draggable: true
});
    prolist.push(product);
    localStorage.setItem("products", JSON.stringify(prolist));
    display();
    clear();
   
}
    console.log(prolist);

}

function display(){
    var box = "";
    for(var i = 0; i < prolist.length; i++){
        box+=`   <tr class="">
        <th>${i + 1}</th>
        <td><img src="${prolist[i].imge}" class="image-w"></td>
        <td class="">${prolist[i].name}</td>
        <td>${prolist[i].price}</td>
        <td>${prolist[i].type}</td>
        <td>${prolist[i].des}</td>
        <td>
        <div class="d-flex justify-content-evenly">
        <button type="button" id="editBtn" class="btn btn-primary w-25" onclick="editpro(${i})">Edit</button>
            <button type="button" id="delBtn" class="btn btn-danger w-25" onclick="remove(${i})">Delete</button>
        </div>
        </td>
    </tr>`
    }
tbody.innerHTML = box;
}
function clear(){
    nameInput.value = "";
    priceInput.value= "";
    typeInput.value="";
    desInput.value="";
    imageBase64 = "";
    photoImg.src ="images/product.jpg";
    photoInput.value="";
}

function remove(del){
    Swal.fire({
  title: "Drag me!",
  icon: "success",
  draggable: true
});
prolist.splice(del,1);
localStorage.setItem("products", JSON.stringify(prolist));
display();
}

function search(){
    var text = searchInput.value.toLowerCase();
    var name;
    var box = "";
    for(var i = 0; i < prolist.length; i++){
        name = prolist[i].name.toLowerCase();
        if(name.includes(text)){
                box+=`    <tr>
        <th>${i + 1}</th>
        <td><img src="${prolist[i].imge}" class="image-w"></td>
        <td>${prolist[i].name}</td>
        <td>${prolist[i].price}</td>
        <td>${prolist[i].type}</td>
        <td>${prolist[i].des}</td>
        <td>
        <button type="button" id="editBtn" class="btn btn-primary" onclick="editpro()">Edit</button>
        <button type="button" id="delBtn" class="btn btn-danger" onclick="remove(${i})">Delete</button>
        </td>
    </tr>`
        }
    }
    tbody.innerHTML = box;
    // console.log(text);
}
function editpro(add){
    index = add;
    imageBase64 = prolist[add].imge;
    photoImg.src = imageBase64;
    nameInput.value=prolist[add].name;
    priceInput.value=prolist[add].price;
    typeInput.value=prolist[add].type;
    desInput.value=prolist[add].des;
    updateBtn.classList.remove("d-none");
    addBtn.classList.add('d-none');
}
function updatepro(){
    var product = {
       name: nameInput.value,
       price: priceInput.value,
       type: typeInput.value,
       des: desInput.value,
       imge:imageBase64,
     }
     prolist.splice(index,1,product);
     localStorage.setItem("products", JSON.stringify(prolist));
     display();
    updateBtn.classList.add("d-none");
    addBtn.classList.remove('d-none');
    clear();
}


function validationname(){
    var name =nameInput.value
var regex =/^[A-Z][a-z]{3,7}$/;

if(regex.test(name)){
alertName.classList.add('d-none');
nameInput.classList.add('is-valid');
nameInput.classList.remove('is-invalid');
return true;
}else{
    alertName.classList.remove('d-none');
nameInput.classList.add('is-invalid');
nameInput.classList.remove('is-valid');
return false;
}

}
function validationprice(){
    var price =priceInput.value
var regex =/^([1-9][0-9]{3}|10000)$/;

if(regex.test(price)){
alertPrice.classList.add('d-none');
priceInput.classList.add('is-valid');
priceInput.classList.remove('is-invalid');
return true;
}else{
    alertPrice.classList.remove('d-none');
priceInput.classList.add('is-invalid');
priceInput.classList.remove('is-valid');
return false;
}
}
function validationtype(){
    var type =typeInput.value
var regex =/(Mobile|Screen|Tablet)/;

if(regex.test(type)){
alertType.classList.add('d-none');
typeInput.classList.add('is-valid');
typeInput.classList.remove('is-invalid');
return true
}else{
alertType.classList.remove('d-none');
typeInput.classList.add('is-invalid');
typeInput.classList.remove('is-valid');
return false
}
}
function validationdes(){
    var des =desInput.value
var regex =/([A-z]|[a-z]{500})/;

if(regex.test(des)){
alertDes.classList.add('d-none');
desInput.classList.add('is-valid');
desInput.classList.remove('is-invalid');
return true;
}else{
alertDes.classList.remove('d-none');
desInput.classList.add('is-invalid');
desInput.classList.remove('is-valid');
return false;
}
}
photoInput.addEventListener("change",function(){
  let file =photoInput.files[0];
  let reader = new FileReader();
  reader.readAsDataURL(file);
  reader.addEventListener("load",function(){
    imageBase64 = reader.result;
    photoImg.src = imageBase64;
    // console.log(imageBase64)
  })
})