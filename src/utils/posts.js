export function getPosts() {
  return JSON.parse(localStorage.getItem("posts")) || [];
}

export function getPost(id) {
  const posts = getPosts();

  return posts.find((post) => post.id === Number(id));
}

export function getTempletes() {
  const templetes = JSON.parse(localStorage.getItem("templetes")) || [];

  return templetes.filter((item) => item.type === "template");
}
