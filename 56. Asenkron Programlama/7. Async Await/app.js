// ? Async Await
// async promise değer döner
async function hello() {
  return "hello";
}
console.log(hello());

document.querySelector("#button").addEventListener("click", async () => {
  const responsePost = await fetch(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  const post = await responsePost.json();
  const responsoComment = await fetch(
    `https://jsonplaceholder.typicode.com/comments?postId=${post.id}`
  );
  const comments = await responsoComment.json();
  console.log(comments);
});
