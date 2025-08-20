document.addEventListener('DOMContentLoaded', function () {
    // Revenue Projections Chart
    new Chart(document.getElementById('revenueChart'), {
        type: 'bar',
        data: {
            labels: ['12-Month', '24-Month', '36-Month'],
            datasets: [
                {
                    label: '100% Occupancy',
                    data: [288000, 576000, 864000],
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                },
                {
                    label: '60% Occupancy',
                    data: [172800, 345600, 518400],
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: '40% Occupancy',
                    data: [115200, 230400, 345600],
                    backgroundColor: 'rgba(255, 206, 86, 0.2)',
                    borderColor: 'rgba(255, 206, 86, 1)',
                    borderWidth: 1
                },
                {
                    label: '20% Occupancy',
                    data: [57600, 115200, 172800],
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Revenue Projections'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });

    // Expenses Chart
    new Chart(document.getElementById('expensesChart'), {
        type: 'bar',
        data: {
            labels: ['12-Month', '24-Month', '36-Month'],
            datasets: [
                {
                    label: 'Staff',
                    data: [8117, 16234, 24351],
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Food & Beverage',
                    data: [24000, 48000, 72000],
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Maintenance',
                    data: [620, 1240, 1860],
                    backgroundColor: 'rgba(255, 206, 86, 0.2)',
                    borderColor: 'rgba(255, 206, 86, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Wi-Fi',
                    data: [372, 744, 1116],
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Expenditure'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    stacked: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                },
                x: {
                    stacked: true
                }
            }
        }
    });

    // Net Profit Chart
    new Chart(document.getElementById('profitChart'), {
        type: 'bar',
        data: {
            labels: ['12-Month', '24-Month', '36-Month'],
            datasets: [
                {
                    label: '100% Occupancy',
                    data: [254891, 509782, 764673],
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                },
                {
                    label: '60% Occupancy',
                    data: [149688, 299376, 449064],
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: '40% Occupancy',
                    data: [97086, 194172, 291258],
                    backgroundColor: 'rgba(255, 206, 86, 0.2)',
                    borderColor: 'rgba(255, 206, 86, 1)',
                    borderWidth: 1
                },
                {
                    label: '20% Occupancy',
                    data: [44484, 88968, 133452],
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Net Profit'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });

    // Capital Expenditure Breakdown Chart
    new Chart(document.getElementById('capitalExpenditureChart'), {
        type: 'doughnut',
        data: {
            labels: ['One-Bedroom Units', 'Two-Bedroom Unit', 'Site Prep & Utilities', 'Furnishing & Fit-Out', 'Launch Ops'],
            datasets: [{
                data: [70000, 50000, 20000, 25000, 15000],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Capital Expenditure Breakdown'
                }
            }
        }
    });

    // Profit Projections Overview Chart
    new Chart(document.getElementById('profitProjectionsChart'), {
        type: 'line',
        data: {
            labels: ['12-Month', '24-Month', '36-Month'],
            datasets: [
                {
                    label: '100% Occupancy',
                    data: [254891, 509782, 764673],
                    borderColor: 'rgba(75, 192, 192, 1)',
                    fill: false,
                    tension: 0.1
                },
                {
                    label: '60% Occupancy',
                    data: [149688, 299376, 449064],
                    borderColor: 'rgba(54, 162, 235, 1)',
                    fill: false,
                    tension: 0.1
                },
                {
                    label: '40% Occupancy',
                    data: [97086, 194172, 291258],
                    borderColor: 'rgba(255, 206, 86, 1)',
                    fill: false,
                    tension: 0.1
                },
                {
                    label: '20% Occupancy',
                    data: [44484, 88968, 133452],
                    borderColor: 'rgba(255, 99, 132, 1)',
                    fill: false,
                    tension: 0.1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Profit Projections Overview'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
});
