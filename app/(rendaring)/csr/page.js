"use client";
import { useEffect, useState } from "react";

function CSR() {
  const [posts, setPost] = useState([]);

  async function getData() {
    const res = await fetch(
      "https://69121c6d52a60f10c820a4bb.mockapi.io/posts",
    );
    const data = await res.json();
    setPost(data);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className=" grid grid-cols-4">
        {posts.map((post) => (
          <p key={post.id}>{post.name}</p>
        ))}
      </div>
    </>
  );
}

export default CSR;
