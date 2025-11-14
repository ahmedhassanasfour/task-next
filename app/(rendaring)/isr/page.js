async function getData() {
  const res = await fetch("https://69121c6d52a60f10c820a4bb.mockapi.io/posts", {
    next: {
      revalidate: 10,
    },
  });
  return res.json();
}

async function SSR() {
  const posts = await getData();
  return (
    <div>
      <div className=" grid grid-cols-4">
        {posts.map((post) => (
          <p key={post.id}>{post.name}</p>
        ))}
      </div>
    </div>
  );
}

export default SSR;
