// main.js
import { fetchPosts } from './api.js';

const statusDiv = document.getElementById("status");
const cardsDiv = document.getElementById("cards");

async function loadPosts() {
    statusDiv.textContent = "Loading...";
    cardsDiv.innerHTML = "";
    try {
        const posts = await fetchPosts();
        statusDiv.textContent = "";
        posts.forEach(post => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <div class="card-title">${post.title}</div>
                <div class="card-body">${post.body}</div>
            `;
            cardsDiv.appendChild(card);
        });
    } catch (err) {
        statusDiv.textContent = "Error: " + err.message;
    }
}

document.addEventListener("DOMContentLoaded", loadPosts);
