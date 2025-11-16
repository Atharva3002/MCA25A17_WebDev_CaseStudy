// api.js
export async function fetchPosts() {
    const url = "https://jsonplaceholder.typicode.com/posts?_limit=10";
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }
    return response.json();
}
