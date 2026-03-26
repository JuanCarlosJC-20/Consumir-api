//función para consulta todos los productos
async function getAllProducts(){

  var products = await queue(urlProducts, get);

  var container = document.getElementById("container-products");
  container.innerHTML = "";

  const fields = ["id", "title", "description","price"];

  loadData(container, products, fields);
}

//funcion para crear un producto
async function createProduct(){

  const productData = {
    title:document.getElementById("title").value,
    description: document.getElementById("description").value,
    price: document.getElementById("price").value
  };

  if (!productData.title || !productData.description || isNaN(productData.price)) {
  alert("Todos los campos son obligatorios");
  return;
}
else{
  alert("Producto creado con exito");
}

  var product = await queue(urlProducts, post, JSON.stringify(productData));

  var container = document.getElementById("container-products");
  container.innerHTML = "";

  const fields = ["id", "title", "description","price"];

  loadData(container, product, fields);
}

//función para consultar un producto por id
async function getProductbyId(){

  const id = document.getElementById("id-producto").value;

  var products = await queue(urlProducts+"/"+id, get);
  var container = document.getElementById("container-products");
  container.innerHTML = "";

  const fields = ["id", "title", "description","price"];

  loadData(container, products, fields);
}

//eliminar un producto por id
async function deleteProducto(){

  const id = document.getElementById("id-producto").value;
  
  var products = await queue(urlProducts+"/"+id, deletes);
  alert("Producto eliminado con exito");
}


//actualizar un producto
async function updateProduct(){

  const id = document.getElementById("actilizar-id").value;

  const productData = {
     
    title:document.getElementById("title").value,
    description: document.getElementById("description").value,
    price: document.getElementById("price").value
  };
  if (!productData.title || !productData.description || isNaN(productData.price)) {
  alert("Todos los campos son obligatorios");
  return;
}
else{
  alert("Producto actualizado con exito");
}
  var product = await queue(urlProducts+"/"+id, put, JSON.stringify(productData));
  var container = document.getElementById("container-products");
  container.innerHTML = "";
  const fields = ["id", "title", "description","price"];
  loadData(container, product, fields);
}






