const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalElement = document.getElementById("total");

let total = 0;

// Handle Form Submit
expenseForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const description = document.getElementById("description").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  if (description && amount > 0) {
    // Create expense item
    const li = document.createElement("li");
    li.innerHTML = `
      ${description} - ${category} <span>₹${amount}</span>
      <button class="delete-btn">X</button>
    `;

    // Delete functionality
    li.querySelector(".delete-btn").addEventListener("click", function() {
      total -= amount;
      totalElement.textContent = total;
      expenseList.removeChild(li);
    });

    expenseList.appendChild(li);

    // Update total
    total += amount;
    totalElement.textContent = total;

    // Reset form
    expenseForm.reset();
  }
});
