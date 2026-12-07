
let currentMode = "add";

function setMode(mode) {
    currentMode = mode;

    document.getElementById("addBtn").classList.toggle(
        "active", mode === "add"
    );

    document.getElementById("removeBtn").classList.toggle(
        "active", mode === "remove"
    );

    document.getElementById("totalLabel").innerText =
        mode === "add"
        ? "Total Amount (Including GST)"
        : "Original Amount (Before GST)";

    document.getElementById("message").innerText = "";
}

function calculateGST() {

    let amount = parseFloat(document.getElementById("amount").value);
    let per = parseFloat(document.getElementById("rate").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    let GST_Amount, Net_Price;

    if (currentMode === "add") {

        // Add GST
        GST_Amount = amount * per / 100;
        Net_Price = amount + GST_Amount;

    } else {

        // Remove GST - Your Original Formula
        GST_Amount = amount - (amount * (100 / (100 + per)));
        Net_Price = amount - GST_Amount;

    }

    let CGST_Amount = GST_Amount / 2;
    let SGST_Amount = GST_Amount / 2;

    document.getElementById("originalAmount").innerText =
        "₹" + amount.toFixed(2);

    document.getElementById("gstRate").innerText =
        per + "%";

    document.getElementById("gstAmount").innerText =
        "₹" + GST_Amount.toFixed(2);

    document.getElementById("cgstAmount").innerText =
        "₹" + CGST_Amount.toFixed(2);

    document.getElementById("sgstAmount").innerText =
        "₹" + SGST_Amount.toFixed(2);

    document.getElementById("netAmount").innerText =
        "₹" + Net_Price.toFixed(2);

    document.getElementById("message").innerText =
        "✓ Calculation completed successfully!";
}

function resetCalculator() {

    document.getElementById("amount").value = "";
    document.getElementById("rate").value = "18";

    setMode("add");

    document.getElementById("originalAmount").innerText = "₹0.00";
    document.getElementById("gstRate").innerText = "18%";
    document.getElementById("gstAmount").innerText = "₹0.00";
    document.getElementById("cgstAmount").innerText = "₹0.00";
    document.getElementById("sgstAmount").innerText = "₹0.00";
    document.getElementById("netAmount").innerText = "₹0.00";
}

function copyResult() {

    let result = `
GST CALCULATOR BILL
-----------------------
Original Amount: ${document.getElementById("originalAmount").innerText}
GST Rate: ${document.getElementById("gstRate").innerText}
GST Amount: ${document.getElementById("gstAmount").innerText}
CGST Amount: ${document.getElementById("cgstAmount").innerText}
SGST Amount: ${document.getElementById("sgstAmount").innerText}
Net Amount: ${document.getElementById("netAmount").innerText}
`;

    navigator.clipboard.writeText(result)
        .then(() => {
            document.getElementById("message").innerText =
                "✓ Result copied successfully!";
        })
        .catch(() => {
            document.getElementById("message").innerText =
                "Unable to copy. Please try again.";
        });
}
