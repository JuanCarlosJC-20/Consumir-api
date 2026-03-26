//función para consulta todos los carritos
async function getAllCarts(){

  var carts = await queue(urlCarts, get);

  var container = document.getElementById("container-carts");
  container.innerHTML = "";

  const fields = ["id", "userId", "date"];

  loadData(container, carts, fields);
}

//función para consultar un carrito por id
async function getCartbyId(){

  const id = document.getElementById("id-cart").value;

  var carts = await queue(urlCarts+"/"+id, get);
  var container = document.getElementById("container-carts");
  container.innerHTML = "";

  const fields = ["id", "userId", "date"];

  loadData(container, carts, fields);
}

//crear un nuevo carrito
async function createCart(){

  const cartData={
    userId: document.getElementById("userId").value,
    date: document.getElementById("date").value
  };

  if (!cartData.userId || !cartData.date) {
    alert("Todos los campos son obligatorios");
    return;
  }
  else{
    alert("Carrito creado con exito");
  }

  var cart = await queue(urlCarts, post, JSON.stringify(cartData));

  var container = document.getElementById("container-carts");
  container.innerHTML = "";

  const fields=["id", "userId", "date"];

  loadData(container, cart, fields);
}

//actualizar un carrito
async function updateCart(){

  const id = document.getElementById("actualizar-id-cart").value;

  const cartData = {
    userId: document.getElementById("userId").value,
    date: document.getElementById("date").value
  };

  if (!cartData.userId || !cartData.date) {
    alert("Todos los campos son obligatorios");
    return;
  }
  else{
    alert("Carrito actualizado con exito");
  }

  var cart = await queue(urlCarts+"/"+id, put, JSON.stringify(cartData));
  var container = document.getElementById("container-carts");
  container.innerHTML = "";
  const fields = ["id", "userId", "date"];
  loadData(container, cart, fields);
}

//eliminar un carrito por id
async function deleteCart(){

  const id = document.getElementById("id-cart").value;
  
  var cart = await queue(urlCarts+"/"+id, deletes);
  alert("Carrito eliminado con exito");
}
