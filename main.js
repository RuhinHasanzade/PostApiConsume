const container = document.getElementById("posts-container");
const template = document.getElementById("post-template");
const tagSelect = document.getElementById("tagSelect");

let allPost = []

// false - 0
// true - 1

// console.log(allPost.length);


function renderPost(list) {
  container.innerHTML = ""
  if(!list.length) {
    container.innerHTML = "Post tapilmadi"
    return;
  }

  list.forEach(post=>{
    container.innerHTML += `
       <div class="post-card">
          <h2 class="post-title">${post.title}</h2>
          <p class="post-body">${post.body}</p>
            <div>
              ${post.tags.map(t=> `<span class="tag">#${t}</span>`).join("")}
            </div>
          <div class="post-stats">
            <span class="likes">👍 Likes: ${post.reactions.likes}</span>
            <span class="dislikes">👎 Dislikes: ${post.reactions.dislikes}</span>
            <span class="views">👁 Views: ${post.views}</span>
          </div>
        
        </div>

    `
  })
}

// renderPost(allPost)

function fillSelect() {
  const allTags = new Set();

  allPost.forEach(p=> p.tags.forEach(t=> allTags.add(t)))

  tagSelect.innerHTML = `<option value="">--Tag sec--</option>`

  allTags.forEach(tag => {
    tagSelect.innerHTML += `<option value="${tag}">${tag}</option>`
  })

  tagSelect.addEventListener("change", ()=>{
    const selectedTag = tagSelect.value

    if(!selectedTag) {
      renderPost(allPost)
      return
    }

    const filtered = allPost.filter(p=>p.tags.includes(selectedTag))
    renderPost(filtered)
  })

  
  
}


async function getPosts() {
  container.innerHTML = "Loading..."

  const response = await fetch("https://dummyjson.com/posts")
  const data = await response.json();

  allPost = data.posts
  fillSelect()
  renderPost(allPost)
  


}


getPosts();