const getUsers = async function () {
  const response = await fetch("./data/users.json");
  if (response.ok) {
    const result = await response.json();
    return result;
  }
  return false;
};

const messageEl = document.getElementById("message");

document.getElementById("connexion-form").addEventListener("submit", function (e) {
  e.preventDefault();
  messageEl.innerHTML = "";
  const email = document.querySelector('input[name="email"]').value;
  const password = document.querySelector('input[name="password"]').value;

  if (!email || !password) {
    messageEl.innerHTML = '<div class="alert alert-warning" role="alert">Veuillez renseigner l\'email et le mot de passe.</div>';
    return;
  }

  getUsers().then((users) => {
    if (users) {
      const foundUser = users.find(
        (u) => u.email === email.trim() && u.password === password.trim()
      );
      if (foundUser) {
        localStorage.setItem("user_id", foundUser.id);
        localStorage.setItem("email", foundUser.email);
        localStorage.setItem("role", foundUser.role);
        window.location.href = "index.html";
      } else {
        messageEl.innerHTML = '<div class="alert alert-danger" role="alert">Utilisateur ou mot de passe incorrect.</div>';
      }
    } else {
      messageEl.innerHTML = '<div class="alert alert-danger" role="alert">Erreur lors de la récupération des utilisateurs.</div>';
    }
  });
});

/* Toggle password visibility */
const pwdToggle = document.querySelector('.pwd-toggle');
if (pwdToggle) {
  pwdToggle.addEventListener('click', function () {
    const pwd = document.getElementById('password');
    if (pwd.type === 'password') {
      pwd.type = 'text';
      pwdToggle.innerText = '🙈';
      pwdToggle.setAttribute('aria-pressed', 'true');
    } else {
      pwd.type = 'password';
      pwdToggle.innerText = '👁️';
      pwdToggle.setAttribute('aria-pressed', 'false');
    }
  });
}
