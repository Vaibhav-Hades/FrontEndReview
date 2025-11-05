document.getElementById('productForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("✅ Product submitted successfully!");
  this.reset();
});
