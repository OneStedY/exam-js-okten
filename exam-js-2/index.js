// index.js
// Fetch users and render them in a grid. Each user card includes id, name and a link to user-details.html?userId=ID

async function fetchUsers(){
  try{
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if(!res.ok) throw new Error('Network error');
    return await res.json();
  }catch(err){
    console.error(err);
    return [];
  }
}

function createUserCard(user){
  const card = document.createElement('article');
  card.className = 'user-card';
  const h = document.createElement('h3');
  h.textContent = `${user.id}. ${user.name}`;
  const p = document.createElement('p');
  p.textContent = user.email ? user.email : '';
  const actions = document.createElement('div');
  actions.className = 'user-actions';
  const detailsLink = document.createElement('a');
  detailsLink.href = `user-details.html?userId=${encodeURIComponent(user.id)}`;
  detailsLink.textContent = 'Details';
  detailsLink.setAttribute('aria-label', `Open details for ${user.name}`);

  actions.appendChild(detailsLink);
  card.appendChild(h);
  card.appendChild(p);
  card.appendChild(actions);
  return card;
}

async function init(){
  const grid = document.getElementById('usersGrid');
  grid.textContent = 'Loading...';
  const users = await fetchUsers();
  grid.textContent = '';
  if(users.length === 0){
    grid.textContent = 'No users found.';
    return;
  }
  users.forEach(u => {
    const card = createUserCard(u);
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', init);
