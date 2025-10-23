let chartInstance = null;

window.onload = function () {
    // Initialize the chart on page load
    const ctx = document.getElementById("emiChart").getContext("2d");

    chartInstance = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Principal Amount", "Total Interest"],
            datasets: [
                {
                    data: [1, 1], // default equal parts
                    backgroundColor: ["#667eea", "#f56565"],
                    hoverOffset: 10,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: "bottom" },
                title: {
                    display: true,
                    text: "Principal vs Interest",
                    font: { size: 18 },
                },
            },
        },
    });
};

// calculate emi function
function calculateEMI() {
    const principal = parseFloat(document.getElementById("loanAmount").value);
    const rate = parseFloat(document.getElementById("interestRate").value) / 12 / 100;
    const years = parseFloat(document.getElementById("loanTenure").value);
    const months = years * 12;

    if (!principal || !rate || !months) {
        alert("Please fill all fields correctly.");
        return;
    }

    const emi = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    // Format numbers with commas (Indian style)
    const formatAmount = (num) => num.toLocaleString("en-IN", { maximumFractionDigits: 2 });

    document.getElementById("emiResult").textContent = `₹${formatAmount(emi)}`;
    document.getElementById("totalInterest").textContent = `₹${formatAmount(totalInterest)}`;
    document.getElementById("totalPayment").textContent = `₹${formatAmount(totalPayment)}`;

    // Update chart data
    chartInstance.data.datasets[0].data = [principal, totalInterest];
    chartInstance.update();
}