//función para consulta todos los productos
async function getAllProducts(){

  var products = await queue(urlProducts, get);

  var container = document.getElementById("container-products");
  container.innerHTML = "";

  const fields = ["id", "title", "description","price"];

  loadData(container, products, fields);
}




