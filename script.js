// Currency conversion rates (static example)
const rates = {
    USD: { INR: 83.3, EUR: 0.92, GBP: 0.79, USD: 1 },
    EUR: { INR: 90.4, USD: 1.09, GBP: 0.86, EUR: 1 },
    GBP: { INR: 105.2, USD: 1.27, EUR: 1.16, GBP: 1 },
    INR: { USD: 0.012, EUR: 0.011, GBP: 0.0095, INR: 1 }
};

// Main conversion function
function convertCurrency() {
    let amount = parseFloat(document.getElementById('amount').value) || 0;
    let from = document.getElementById('fromCurrency').value;
    let to = document.getElementById('toCurrency').value;

    // Calculation
    let converted = amount * rates[from][to];

    // Display result
    document.getElementById('result').innerHTML =
        `Converted Amount: ${converted.toFixed(2)} ${to}`;
}
