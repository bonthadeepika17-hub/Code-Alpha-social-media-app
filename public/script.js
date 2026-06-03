async function loadPosts() {
    try {
        const response = await fetch("/api/posts/all");
        const posts = await response.json();

        let output = "";

        posts.forEach(post => {
            output += `
                <div class="post">
                    <h3>${post.user}</h3>
                    <p>${post.content}</p>
                    <p class="likes">Likes: ${post.likes}</p>

                    <h4>Comments:</h4>
                    <ul>
                        ${post.comments.map(comment =>
                            `<li>${comment.text}</li>`
                        ).join("")}
                    </ul>
                </div>
            `;
        });

        document.getElementById("posts").innerHTML = output;

    } catch (error) {
        console.error(error);
    }
}