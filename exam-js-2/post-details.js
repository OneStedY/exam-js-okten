// post-details.js
// Reads postId (and optional userId) from URL, fetches post and comments, renders them.

function qsp(name){ return new URLSearchParams(location.search).get(name); }

async function fetchPost(postId){
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/' + encodeURIComponent(postId));
  if(!res.ok) throw new Error('Failed to fetch post');
  return res.json();
}

async function fetchComments(postId){
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/' + encodeURIComponent(postId) + '/comments');
  if(!res.ok) throw new Error('Failed to fetch comments');
  return res.json();
}

function renderPost(post){
  const container = document.getElementById('postBlock');
  container.innerHTML = '';
  const pre = document.createElement('pre');
  pre.style.whiteSpace = 'pre-wrap';
  pre.textContent = JSON.stringify(post, null, 2);
  container.appendChild(pre);
}

function createCommentCard(c){
  const card = document.createElement('article');
  card.className = 'comment-card';
  const h = document.createElement('h5');
  h.textContent = c.name + ' (' + c.email + ')';
  const p = document.createElement('p');
  p.textContent = c.body;
  card.appendChild(h);
  card.appendChild(p);
  return card;
}

async function init(){
  const postId = qsp('postId');
  const userId = qsp('userId');
  const backLink = document.getElementById('backToUser');
  if(userId){
    backLink.href = 'user-details.html?userId=' + encodeURIComponent(userId);
  }else{
    backLink.href = 'index.html';
  }

  if(!postId){
    document.getElementById('postBlock').textContent = 'No postId provided.';
    return;
  }

  try{
    const post = await fetchPost(postId);
    renderPost(post);
    const comments = await fetchComments(postId);
    const grid = document.getElementById('commentsGrid');
    grid.innerHTML = '';
    comments.forEach(c=> grid.appendChild(createCommentCard(c)));
  }catch(err){
    console.error(err);
    document.getElementById('postBlock').textContent = 'Error loading post or comments.';
  }
}

document.addEventListener('DOMContentLoaded', init);
