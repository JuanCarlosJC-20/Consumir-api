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
//función para consultar un producto por id
async function getUsersbyId(){

  const id = document.getElementById("id-users").value;

  var users = await queue(urlUsers+"/"+id, get);
  var container = document.getElementById("container-users");
  container.innerHTML = "";

 const fields = ["id", "firstName", "lastName","email","age"];


  loadData(container, users, fields);
}