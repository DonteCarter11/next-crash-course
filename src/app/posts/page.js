"use client";
import { useEffect, useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        cache: "no-store",
      });
      const data = await res.json();
      setPosts(data);
    };

    fetchData();
  }, []);

  return (
    <>
      <h1>This is the Posts page</h1>
      <ul>
        {posts.map((post) => {
          return <li key={post.id}>{post.title}</li>;
        })}
      </ul>
    </>
  );
}
// "use client";
// import { useEffect, useState } from "react";

// export default function Posts() {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
//         cache: "no-store",
//       });
//       const data = await res.json();
//       setPosts(data);
//     };

//     fetchData();
//   }, []);

//   return (
//     <>
//       <h1>This is the Posts page</h1>
//       {posts?.map((post) => {
//         return (
//           <ul>
//             <li key={post.id}>{post.title}</li>
//           </ul>
//         );
//       })}
//     </>
//   );
// }

// // https://jsonplaceholder.typicode.com/posts
