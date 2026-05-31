// Get the balance element from the page
var current_balance_el = document.getElementById("balance-amount");

// Get the validation message element
var message_el = document.getElementById("validation-message");

// Credit button function - ADDS money
function addCredit() {

    var entered_amount_el = document.getElementById("amount-input").value;

    // Validation a - check if input is empty
    if (entered_amount_el === "") {
        message_el.innerHTML = "Please enter amount.";
        message_el.style.color = "red";
        return;
    }

    // Validation b - check if amount is greater than zero
    if (parseInt(entered_amount_el) <= 0) {
        message_el.innerHTML = "Please enter amount greater than 0";
        message_el.style.color = "red";
        return;
    }

    // All validations passed - add the amount
    var account_balance = parseInt(current_balance_el.innerText) + parseInt(entered_amount_el);
    current_balance_el.innerHTML = parseInt(account_balance);

    // Clear message and input
    message_el.innerHTML = "";
    document.getElementById("amount-input").value = "";
}

// Debit button function - SUBTRACTS money
function addDebit() {

    var entered_amount_el = document.getElementById("amount-input").value;

    // Validation a - check if input is empty
    if (entered_amount_el === "") {
        message_el.innerHTML = "Please enter amount.";
        message_el.style.color = "red";
        return;
    }

    // Validation b - check if amount is greater than zero
    if (parseInt(entered_amount_el) <= 0) {
        message_el.innerHTML = "Please enter amount greater than 0";
        message_el.style.color = "red";
        return;
    }

    // Validation c - check if amount is greater than available balance
    if (parseInt(entered_amount_el) > parseInt(current_balance_el.innerText)) {
        message_el.innerHTML = "You don't have balance. Please enter lesser amount.";
        message_el.style.color = "red";
        return;
    }

    // All validations passed - subtract the amount
    var account_balance = parseInt(current_balance_el.innerText) - parseInt(entered_amount_el);
    current_balance_el.innerHTML = parseInt(account_balance);

    // Clear message and input
    message_el.innerHTML = "";
    document.getElementById("amount-input").value = "";
}