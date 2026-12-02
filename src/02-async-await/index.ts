import { fetchPost, fetchAllPosts } from './api';

// async function — marks that this function contains awaitable operations
async function main(): Promise<void> {
  console.log('\n--- Async / Await ---');

  // await pauses execution here (not the whole program) until the Promise resolves
  // PHP equivalent: $post = fetchPost(1);  <-- always blocking
  const post = await fetchPost(1);
  console.log('Single fetch:', post.title);

  // Concurrent fetches — all three run at the same time
  const posts = await fetchAllPosts([2, 3, 4]);
  posts.forEach(p => console.log('Batch fetch:', p.title));

  // try/catch with async works exactly like PHP try/catch
  try {
    await fetchPost(-1);
  } catch (error) {
    // error is `unknown` in TS strict mode — must narrow the type before using it
    if (error instanceof Error) {
      console.log('Caught error:', error.message);
    }
  }
}

// Top-level async entry point — call main() and handle any uncaught rejections
main().catch(console.error);
