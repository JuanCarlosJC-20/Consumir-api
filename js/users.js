//función para consulta todos los productos 
async function getAllUsers(){
  var users=await queue(urlUsers,get);
  var container=document.getElementById("container-users");
  container.innerHTML="";
  console.log(users);
   const fields = ["id", "firstName", "lastName","email"];
  loadData(container,users,fields);
}