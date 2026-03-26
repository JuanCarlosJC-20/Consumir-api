//función para consulta todos los posts
async function getAllPosts(){

  var posts = await queue(urlPosts, get);

  var container = document.getElementById("container-posts");
  container.innerHTML = "";

  const fields = ["id", "title", "body"];

  loadData(container, posts, fields);
}

//función para consultar un post por id
async function getPostbyId(){

  const id = document.getElementById("id-post").value;

  var posts = await queue(urlPosts+"/"+id, get);
  var container = document.getElementById("container-posts");
  container.innerHTML = "";

  const fields = ["id", "title", "body"];

  loadData(container, posts, fields);
}

//crear un nuevo post
async function createPost(){

  const postData={
    title: document.getElementById("title").value,
    body: document.getElementById("body").value,
    userId: document.getElementById("userId").value
  };

  if (!postData.title || !postData.body || !postData.userId) {
    alert("Todos los campos son obligatorios");
    return;
  }
  else{
    alert("Post creado con exito");
  }

  var post = await queue(urlPosts, post, JSON.stringify(postData));

  var container = document.getElementById("container-posts");
  container.innerHTML = "";

  const fields=["id", "title", "body"];

  loadData(container, post, fields);
}

//actualizar un post
async function updatePost(){

  const id = document.getElementById("actualizar-id-post").value;

  const postData = {
    title: document.getElementById("title").value,
    body: document.getElementById("body").value,
    userId: document.getElementById("userId").value
  };

  if (!postData.title || !postData.body || !postData.userId) {
    alert("Todos los campos son obligatorios");
    return;
  }
  else{
    alert("Post actualizado con exito");
  }

  var post = await queue(urlPosts+"/"+id, put, JSON.stringify(postData));
  var container = document.getElementById("container-posts");
  container.innerHTML = "";
  const fields = ["id", "title", "body"];
  loadData(container, post, fields);
}

//eliminar un post por id
async function deletePost(){

  const id = document.getElementById("id-post").value;
  
  var post = await queue(urlPosts+"/"+id, deletes);
  alert("Post eliminado con exito");
}
