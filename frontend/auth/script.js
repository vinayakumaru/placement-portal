document.querySelector("form").addEventListener("submit", async function (e) {
  e.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const name = nameInput ? nameInput.value : null;
  const email = emailInput.value;
  const password = passwordInput.value;

  const url = name
    ? "http://localhost:5000/register"
    : "http://localhost:5000/login";

  const payload = name
    ? { name, email, password }
    : { email, password };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    alert(data.message);
  } catch (err) {
    alert("Server not reachable");
  }
});
