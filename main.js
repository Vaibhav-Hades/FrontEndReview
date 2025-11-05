function handleSubmit() {
  const name = document.getElementById("userName").value.trim();
  if (name) {
    alert(`Welcome to FarmConnect, ${name}! 🌾`);
  } else {
    alert("Please enter your name to continue.");
  }
}
