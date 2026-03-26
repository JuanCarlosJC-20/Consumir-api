//función para consulta todos los productos 
async function getAllUsers(){

  var users=await queue(urlUsers,get);
  
 var container=document.getElementById("container-users");
 container.innerHTML="";

console.log(users)
   const fields = ["id", "firstName", "lastName","email","age"];

  loadData(container,users,fields);
}
//filtrar por id 

async function getUsersbyId(){

  const id = document.getElementById("id-users").value;
  if (!id) {
    alert("Por favor, ingresa un ID válido");
    return;
  }
  else{
    alert("Usuario encontrado con exito");
  }

  var users = await queue(urlUsers+"/"+id, get);
  var container = document.getElementById("container-users");
  container.innerHTML = "";

 const fields = ["id", "firstName", "lastName","email","age"];


  loadData(container, users, fields);
  
}

//crear un nuevo usuario
async function createUser(){

  const userData={
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value
  };

  if (!userData.firstName || !userData.lastName || !userData.email || isNaN(userData.age)) {
    alert("Todos los campos son obligatorios");
    return;
  }
  else{
    alert("Usuario creado con exito");
  }

  var user = await queue(urlUsers,post,JSON.stringify(userData));

  var container = document.getElementById("container-users");
  container.innerHTML = "";

  const fields=["id", "firstName", "lastName","email","age"];

  loadData(container, user, fields);
}

//actualizar un usuario
async function updateUser(){

  const id = document.getElementById("actualizar-id").value;

  const userData = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value
  };

  if (!userData.firstName || !userData.lastName || !userData.email || isNaN(userData.age)) {
    alert("Todos los campos son obligatorios");
    return;
  }
  else{
    alert("Usuario actualizado con exito");
  }

  var user = await queue(urlUsers+"/"+id, put, JSON.stringify(userData));
  var container = document.getElementById("container-users");
  container.innerHTML = "";
  const fields = ["id", "firstName", "lastName","email","age"];
  loadData(container, user, fields);
} 

//eliminar un usuario por id
async function deleteUsers(){

  const id = document.getElementById("id-users").value;
  if (!id){
    alert("Por favor, ingresa un ID válido");
    return;
  }
  else{
    alert("Usuario eliminado con exito");
  }

  var users = await queue(urlUsers+"/"+id, deletes);
  alert("Usuario eliminado con exito");
}

//actualizar un usuario por id
//actualizar un producto
async function updateProduct(){

  const id = document.getElementById("actilizar-id").value;
 const userData={
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value
  };

  if (!userData.firstName || !userData.lastName || !userData.email || isNaN(userData.age)) {
    alert("Todos los campos son obligatorios");
    return;
  }
  else{
    alert("Usuario actualizado con exito");
  }
 
  var user = await queue(urlUsers+"/"+id, put, JSON.stringify(userData));
  var container = document.getElementById("container-users");
  container.innerHTML = "";
  const fields = ["id", "firstName", "lastName","email","age"];
  loadData(container, user, fields);
}
