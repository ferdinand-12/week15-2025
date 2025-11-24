"use client";

import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    const data: Post[] = await res.json();
    setPosts(data);
  };

  const createPost = async () => {
    await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ title, content }),
    });
    setTitle("");
    setContent("");
    fetchPosts();
  };

    useEffect(() => {
      (async () => {
        await fetchPosts();  
      })();
    }, []);


  return (
    <div style={{ padding: 20 }}>
      <h1>CRUD Prisma + SQLite</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      /><br />

      <button onClick={createPost}>Create</button>

      <h2>Posts</h2>
      {posts.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #aaa",
            padding: 10,
            marginTop: 10
          }}
        >
          <h3>{p.title}</h3>
          <p>{p.content}</p>
        </div>
      ))}
    </div>
  );
}
