let dropdownVisible = false;

document.addEventListener('DOMContentLoaded', () => {
    const headerRight = document.querySelector('.header-right');
    const username = localStorage.getItem('username'); // Fallback to 'Guest' if undefined
  
    if (username) {
      // Replace the signup button with the username dropdown
      headerRight.innerHTML = `
        <div class="dropdown">
          <button class="btn btn-user">${username}</button>
          <div class="dropdown-content">
            <a href="#" class="btn btn-logout" onclick="logout()">Logout</a>
          </div>
        </div>
      `;
    }
  });
  

function toggleDropdown() {
  const dropdownContent = document.getElementById('dropdown-content');
  dropdownVisible = !dropdownVisible;
  dropdownContent.style.display = dropdownVisible ? 'block' : 'none';
}

function logout() {
  localStorage.removeItem('username'); // Clear username from localStorage
  window.location.reload(); // Reload the page to show the Sign Up button again
}
