document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupFormElement');
  signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const mobile = document.getElementById('signupMobile').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();

    // --- Validation ---
    const nameRegex = /^[A-Za-z\s]+$/;
    const mobileRegex = /^[0-9]{10}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    if (!nameRegex.test(name)) {
      alert("Name should contain only letters.");
      return;
    }

    if (!mobileRegex.test(mobile)) {
      alert("Mobile number should be exactly 10 digits.");
      return;
    }

    if (!passwordRegex.test(password)) {
      alert("Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.");
      return;
    }

    // Send data to server
    try {
      const response = await fetch('http://localhost:3000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, email, password })
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        signupForm.reset();
      } else {
        alert(`Error: ${data.message}`);
      }
    } catch (error) {
      alert('Server error. Please try again later.');
    }
  });

  // --- Login Handler ---
  const loginForm = document.getElementById('loginFormElement');
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const emailOrMobile = document.getElementById('loginEmailOrMobile').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrMobile, password })
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('username', data.name);
        alert(data.message);
        window.location.href = 'index.html';
      } else {
        alert(`Error: ${data.message}`);
      }
    } catch (error) {
      alert('Server error. Please try again later.');
    }
  });
});
