// Get the balance element from the page
var current_balance_el = document.getElementById("balance-amount");

// Credit button function - ADDS money
function addCredit() {

    var entered_amount_el = document.getElementById("amount-input").value;

    if (entered_amount_el === "") {
        alert("Please enter an amount!");
        return;
    }

    // Add entered amount to current balance
    var account_balance = parseInt(current_balance_el.innerText) + parseInt(entered_amount_el);

    // Display updated balance
    current_balance_el.innerHTML = parseInt(account_balance);

    // Clear the input
    document.getElementById("amount-input").value = "";
}

// Debit button function - SUBTRACTS money
function addDebit() {

    var entered_amount_el = document.getElementById("amount-input").value;

    if (entered_amount_el === "") {
        alert("Please enter an amount!");
        return;
    }

    // Subtract entered amount from current balance
    var account_balance = parseInt(current_balance_el.innerText) - parseInt(entered_amount_el);

    // Display updated balance
    current_balance_el.innerHTML = parseInt(account_balance);

    // Clear the input
    document.getElementById("amount-input").value = "";
}