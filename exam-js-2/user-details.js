// user-details.js
// Reads userId from URL, fetches user data, renders full user info, and loads posts on demand (button click).

function qs(param){ return new URLSearchParams(location.search).get(param); }

async function fetchUser(userId){
  const res = await fetch('https://jsonplaceholder.typicode.com/users/' + encodeURIComponent(userId));
  if(!res.ok) throw new Error('Failed to fetch user');
  return res.json();
}

function renderKeyValue(key, val){
  const line = document.createElement('div');
  line.className = 'kv';
  const k = document.createElement('strong');
  k.textContent = key + ': ';
  const v = document.createElement('span');
  v.textContent = typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val);
  line.appendChild(k);
  line.appendChild(v);
  return line;
}

function renderUserFull(user){
  const container = document.getElementById('userBlock');
  container.innerHTML = '';
  // Render all properties recursively
  const pre = document.createElement('pre');
  pre.style.whiteSpace = 'pre-wrap';
  pre.textContent = JSON.stringify(user, null, 2);
  container.appendChild(pre);
}

async function fetchPostsByUser(userId){
  const res = await fetch('https://jsonplaceholder.typicode.com/users/' + encodeURIComponent(userId) + '/posts');
  if(!res.ok) throw new Error('Failed fetching posts');
  return res.json();
}

function createPostCard(post){
  const card = document.createElement('article');
  card.className = 'post-card';
  const h = document.createElement('h4');
  h.textContent = post.title;
  const link = document.createElement('a');
  link.href = 'post-details.html?postId=' + encodeURIComponent(post.id) + '&userId=' + encodeURIComponent(post.userId);
  link.textContent = 'Open post';
  card.appendChild(h);
  card.appendChild(link);
  return card;
}

async function init(){
  const userId = qs('userId');
  if(!userId){
    document.getElementById('userBlock').textContent = 'No userId provided in URL.';
    return;
  }
  try{
    const user = await fetchUser(userId);
    renderUserFull(user);
    // Posts button
    const btn = document.getElementById('showPostsBtn');
    btn.addEventListener('click', async ()=>{
      btn.disabled = true;
      btn.textContent = 'Loading posts...';
      try{
        const posts = await fetchPostsByUser(userId);
        const grid = document.getElementById('postsGrid');
        grid.innerHTML = '';
        posts.forEach(p=> grid.appendChild(createPostCard(p)));
      }catch(e){
        console.error(e);
        alert('Error loading posts');
      }finally{
        btn.disabled = false;
        btn.textContent = 'Posts of current user';
      }
    });
  }catch(err){
    console.error(err);
    document.getElementById('userBlock').textContent = 'Error loading user details.';
  }
}

document.addEventListener('DOMContentLoaded', init);
