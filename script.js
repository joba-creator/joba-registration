function handleRegister() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!email || !password || !phone) {
    alert("Please fill in all fields.");
    return;
  }

  const message = `Please confirm your details:\n\n` +
                  `Email: ${email}\n` +
                  `Password: ${password}\n` +
                  `Phone Number: ${phone}`;

  const confirmed = confirm(message);

  if (confirmed) {
    console.log("User registered:", { email, password, phone });
    alert("Registration successful!");
  } else {
    alert("Registration cancelled.");
  }
}
