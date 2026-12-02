// Simulated async data fetch — in PHP this would be a blocking file_get_contents()
// In JS/TS it's non-blocking: execution continues elsewhere while waiting

export interface Post {
  id: number;
  title: string;
  body: string;
}

// Promise<Post> = "this will eventually return a Post" — like PHP return type hints
export function fetchPost(id: number): Promise<Post> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error(`Invalid post id: ${id}`));
        return;
      }
      resolve({ id, title: `Post ${id}`, body: `Body of post ${id}` });
    }, 100);
  });
}

export function fetchAllPosts(ids: number[]): Promise<Post[]> {
  // Promise.all runs all fetches concurrently — unlike PHP where you'd loop sequentially
  return Promise.all(ids.map(fetchPost));
}
