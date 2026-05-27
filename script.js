let total = 0;

function addExpense() {

    let name = document.getElementById("expenseName").value;

    let amount = parseInt(document.getElementById("expenseAmount").value);

    if(name === "" || isNaN(amount)) {
        alert("Please enter valid details");
        return;
    }

    total += amount;

    document.getElementById("totalAmount").innerText = total;

    let li = document.createElement("li");

    li.textContent = name + " - ₹" + amount;

    document.getElementById("expenseList").appendChild(li);

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}