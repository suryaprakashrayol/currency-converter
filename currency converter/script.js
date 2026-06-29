const currencies = {
    "United States - US Dollar (USD)": 1,
    "India - Indian Rupee (INR)": 83,
    "European Union - Euro (EUR)": 0.92,
    "United Kingdom - Pound Sterling (GBP)": 0.78,
    "Japan - Japanese Yen (JPY)": 145,
    "Australia - Australian Dollar (AUD)": 1.52,
    "Canada - Canadian Dollar (CAD)": 1.36,
    "China - Chinese Yuan (CNY)": 7.24,
    "Singapore - Singapore Dollar (SGD)": 1.35,
    "United Arab Emirates - Dirham (AED)": 3.67,
    "Saudi Arabia - Riyal (SAR)": 3.75,
    "South Africa - Rand (ZAR)": 18.20,
    "New Zealand - New Zealand Dollar (NZD)": 1.65,
    "Russia - Russian Ruble (RUB)": 90.00,
    "South Korea - Won (KRW)": 1380.00,
    "Brazil - Brazilian Real (BRL)": 5.40,
    "Mexico - Mexican Peso (MXN)": 18.30,
    "Thailand - Thai Baht (THB)": 36.00,
    "Malaysia - Malaysian Ringgit (MYR)": 4.70
};

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

for (let country in currencies) {
    fromCurrency.innerHTML += `<option value="${country}">${country}</option>`;
    toCurrency.innerHTML += `<option value="${country}">${country}</option>`;
}

function convertCurrency() {
    const amount = parseFloat(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        document.getElementById("result").innerHTML =
            "Please enter a valid amount";
        return;
    }

    const from = fromCurrency.value;
    const to = toCurrency.value;

    const usdAmount = amount / currencies[from];
    const convertedAmount = usdAmount * currencies[to];

    document.getElementById("result").innerHTML =
        `${amount} converted from ${from} to ${to} = ${convertedAmount.toFixed(2)}`;
}