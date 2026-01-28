// Global variables
let charts = {
    profit: null,
    cashFlow: null,
    costBreakdown: null
};

let scenarios = JSON.parse(localStorage.getItem('costSimulatorScenarios')) || [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadScenarios();
    calculate();

    // Add event listeners for real-time updates
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('change', calculate);
    });

    // Add event listeners for remove buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-remove')) {
            e.target.parentElement.remove();
            calculate();
        }
    });
});

// Add cost item to a list
function addCostItem(listId) {
    const list = document.getElementById(listId);
    const item = document.createElement('div');
    item.className = 'cost-item';
    item.innerHTML = `
        <input type="text" placeholder="Cost name" class="cost-name">
        <input type="number" placeholder="Amount" class="cost-amount" value="0" step="0.01">
        <button class="btn-remove">×</button>
    `;
    list.appendChild(item);

    // Add event listeners to new inputs
    const inputs = item.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('change', calculate);
    });
}

// Get all costs from a list
function getCosts(listId) {
    const items = document.querySelectorAll(`#${listId} .cost-item`);
    const costs = [];
    items.forEach(item => {
        const name = item.querySelector('.cost-name').value || 'Unnamed';
        const amount = parseFloat(item.querySelector('.cost-amount').value) || 0;
        if (amount > 0) {
            costs.push({ name, amount });
        }
    });
    return costs;
}

// Main calculation function
function calculate() {
    const currency = document.getElementById('currency').value;
    const timeHorizon = parseInt(document.getElementById('timeHorizon').value) || 12;
    const unitsSold = parseFloat(document.getElementById('unitsSold').value) || 0;
    const pricePerUnit = parseFloat(document.getElementById('pricePerUnit').value) || 0;
    const revenueGrowth = parseFloat(document.getElementById('revenueGrowth').value) / 100 || 0;
    const inflationRate = parseFloat(document.getElementById('inflationRate').value) / 100 || 0;
    const discountRate = parseFloat(document.getElementById('discountRate').value) / 100 || 0;
    const taxRate = parseFloat(document.getElementById('taxRate').value) / 100 || 0;
    const marketRisk = parseFloat(document.getElementById('marketRisk').value) || 1.0;

    // Get costs
    const fixedCosts = getCosts('fixedCostsList');
    const variableCosts = getCosts('variableCostsList');
    const oneTimeCosts = getCosts('oneTimeCostsList');

    // Calculate totals
    const totalFixedCosts = fixedCosts.reduce((sum, cost) => sum + cost.amount, 0);
    const totalVariableCostPerUnit = variableCosts.reduce((sum, cost) => sum + cost.amount, 0);
    const totalVariableCosts = totalVariableCostPerUnit * unitsSold;
    const totalOneTimeCosts = oneTimeCosts.reduce((sum, cost) => sum + cost.amount, 0);

    // Calculate revenue
    const initialRevenue = pricePerUnit * unitsSold;

    // Calculate margins
    const contributionMarginPerUnit = pricePerUnit - totalVariableCostPerUnit;
    const grossMargin = pricePerUnit > 0 ? ((contributionMarginPerUnit / pricePerUnit) * 100) : 0;

    // Break-even analysis
    const breakEvenUnits = contributionMarginPerUnit > 0 ?
        Math.ceil(totalFixedCosts / contributionMarginPerUnit) : 0;

    // Monthly profit calculation
    const monthlyGrossProfit = initialRevenue - totalVariableCosts;
    const monthlyOperatingProfit = monthlyGrossProfit - totalFixedCosts;
    const monthlyNetProfit = monthlyOperatingProfit * (1 - taxRate);

    // Operating margin
    const operatingMargin = initialRevenue > 0 ?
        ((monthlyOperatingProfit / initialRevenue) * 100) : 0;

    // Cost per unit
    const totalCostPerUnit = totalVariableCostPerUnit + (totalFixedCosts / unitsSold);

    // Time-series projections
    const projections = [];
    let cumulativeCashFlow = -totalOneTimeCosts;
    let paybackMonth = null;
    let npv = -totalOneTimeCosts;

    for (let month = 1; month <= timeHorizon; month++) {
        // Apply growth
        const growthFactor = Math.pow(1 + revenueGrowth, month - 1);
        const inflationFactor = Math.pow(1 + (inflationRate / 12), month - 1);

        // Revenue grows, costs inflate
        const revenue = initialRevenue * growthFactor;
        const units = unitsSold * growthFactor;
        const varCosts = totalVariableCostPerUnit * units * inflationFactor;
        const fixCosts = totalFixedCosts * inflationFactor;

        // Profit calculations
        const grossProfit = revenue - varCosts;
        const operatingProfit = grossProfit - fixCosts;
        const netProfit = operatingProfit * (1 - taxRate);

        cumulativeCashFlow += netProfit;

        // NPV calculation with risk-adjusted discount rate
        const adjustedDiscountRate = discountRate * marketRisk;
        const discountFactor = Math.pow(1 + (adjustedDiscountRate / 12), month);
        npv += netProfit / discountFactor;

        // Payback period
        if (paybackMonth === null && cumulativeCashFlow >= 0) {
            paybackMonth = month;
        }

        projections.push({
            month,
            revenue,
            fixedCosts: fixCosts,
            variableCosts: varCosts,
            grossProfit,
            operatingProfit,
            netProfit,
            cumulativeCashFlow
        });
    }

    // ROI calculation
    const totalRevenue = projections.reduce((sum, p) => sum + p.revenue, 0);
    const totalCosts = projections.reduce((sum, p) => sum + p.fixedCosts + p.variableCosts, 0) + totalOneTimeCosts;
    const totalProfit = projections.reduce((sum, p) => sum + p.netProfit, 0);
    const roi = totalOneTimeCosts > 0 ? ((totalProfit / totalOneTimeCosts) * 100) : 0;

    // Update dashboard
    updateDashboard({
        currency,
        totalFixedCosts,
        totalVariableCosts,
        monthlyRevenue: initialRevenue,
        grossMargin,
        breakEvenUnits,
        netProfit: monthlyNetProfit,
        roi,
        paybackPeriod: paybackMonth,
        npv,
        cumulativeProfit: totalProfit,
        costPerUnit: totalCostPerUnit,
        operatingMargin
    });

    // Update charts
    updateCharts(projections, currency);

    // Risk analysis
    performRiskAnalysis({
        breakEvenUnits,
        unitsSold,
        operatingMargin,
        paybackMonth,
        timeHorizon,
        marketRisk,
        npv
    });
}

// Update dashboard metrics
function updateDashboard(metrics) {
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });

    document.getElementById('totalFixedCosts').textContent =
        metrics.currency + formatter.format(metrics.totalFixedCosts).replace('$', '');
    document.getElementById('totalVariableCosts').textContent =
        metrics.currency + formatter.format(metrics.totalVariableCosts).replace('$', '');
    document.getElementById('monthlyRevenue').textContent =
        metrics.currency + formatter.format(metrics.monthlyRevenue).replace('$', '');
    document.getElementById('grossMargin').textContent =
        metrics.grossMargin.toFixed(1) + '%';
    document.getElementById('breakEvenUnits').textContent =
        metrics.breakEvenUnits.toLocaleString();

    const netProfitEl = document.getElementById('netProfit');
    netProfitEl.textContent = metrics.currency + formatter.format(metrics.netProfit).replace('$', '');
    netProfitEl.className = 'metric-value ' + (metrics.netProfit >= 0 ? 'profit' : 'loss');

    document.getElementById('roi').textContent = metrics.roi.toFixed(1) + '%';
    document.getElementById('paybackPeriod').textContent =
        metrics.paybackPeriod ? metrics.paybackPeriod + ' months' : 'N/A';
    document.getElementById('npv').textContent =
        metrics.currency + formatter.format(metrics.npv).replace('$', '');

    const cumulativeProfitEl = document.getElementById('cumulativeProfit');
    cumulativeProfitEl.textContent = metrics.currency + formatter.format(metrics.cumulativeProfit).replace('$', '');
    cumulativeProfitEl.className = 'metric-value ' + (metrics.cumulativeProfit >= 0 ? 'profit' : 'loss');

    document.getElementById('costPerUnit').textContent =
        metrics.currency + metrics.costPerUnit.toFixed(2);
    document.getElementById('operatingMargin').textContent =
        metrics.operatingMargin.toFixed(1) + '%';
}

// Update charts
function updateCharts(projections, currency) {
    const labels = projections.map(p => `Month ${p.month}`);

    // Profit Chart
    const profitCtx = document.getElementById('profitChart');
    if (charts.profit) {
        charts.profit.destroy();
    }
    charts.profit = new Chart(profitCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Revenue',
                    data: projections.map(p => p.revenue),
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Total Costs',
                    data: projections.map(p => p.fixedCosts + p.variableCosts),
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Net Profit',
                    data: projections.map(p => p.netProfit),
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += currency + context.parsed.y.toLocaleString();
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return currency + (value / 1000).toFixed(0) + 'K';
                        }
                    }
                }
            }
        }
    });

    // Cash Flow Chart
    const cashFlowCtx = document.getElementById('cashFlowChart');
    if (charts.cashFlow) {
        charts.cashFlow.destroy();
    }
    charts.cashFlow = new Chart(cashFlowCtx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Cumulative Cash Flow',
                data: projections.map(p => p.cumulativeCashFlow),
                backgroundColor: projections.map(p =>
                    p.cumulativeCashFlow >= 0 ? 'rgba(16, 185, 129, 0.7)' : 'rgba(239, 68, 68, 0.7)'
                ),
                borderColor: projections.map(p =>
                    p.cumulativeCashFlow >= 0 ? '#10b981' : '#ef4444'
                ),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Cash Flow: ' + currency + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return currency + (value / 1000).toFixed(0) + 'K';
                        }
                    }
                }
            }
        }
    });

    // Cost Breakdown Chart
    const totalFixed = projections.reduce((sum, p) => sum + p.fixedCosts, 0);
    const totalVariable = projections.reduce((sum, p) => sum + p.variableCosts, 0);

    const costBreakdownCtx = document.getElementById('costBreakdownChart');
    if (charts.costBreakdown) {
        charts.costBreakdown.destroy();
    }
    charts.costBreakdown = new Chart(costBreakdownCtx, {
        type: 'doughnut',
        data: {
            labels: ['Fixed Costs', 'Variable Costs'],
            datasets: [{
                data: [totalFixed, totalVariable],
                backgroundColor: [
                    'rgba(124, 58, 237, 0.8)',
                    'rgba(37, 99, 235, 0.8)'
                ],
                borderColor: [
                    '#7c3aed',
                    '#2563eb'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return label + ': ' + currency + value.toLocaleString() +
                                   ' (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

// Risk analysis
function performRiskAnalysis(data) {
    const riskAnalysis = document.getElementById('riskAnalysis');
    const risks = [];

    // Break-even risk
    if (data.unitsSold < data.breakEvenUnits) {
        risks.push({
            level: 'high',
            icon: '🔴',
            title: 'Below Break-Even Point',
            description: `Current sales (${data.unitsSold.toLocaleString()} units) are below break-even (${data.breakEvenUnits.toLocaleString()} units). Business is operating at a loss.`
        });
    } else if (data.unitsSold < data.breakEvenUnits * 1.3) {
        risks.push({
            level: 'medium',
            icon: '🟡',
            title: 'Near Break-Even',
            description: `Sales are only ${((data.unitsSold / data.breakEvenUnits - 1) * 100).toFixed(0)}% above break-even. Small market changes could lead to losses.`
        });
    } else {
        risks.push({
            level: 'low',
            icon: '🟢',
            title: 'Healthy Safety Margin',
            description: `Sales are ${((data.unitsSold / data.breakEvenUnits - 1) * 100).toFixed(0)}% above break-even, providing good protection against market volatility.`
        });
    }

    // Margin risk
    if (data.operatingMargin < 10) {
        risks.push({
            level: 'high',
            icon: '🔴',
            title: 'Low Operating Margin',
            description: `Operating margin of ${data.operatingMargin.toFixed(1)}% is below healthy levels. Limited ability to absorb cost increases.`
        });
    } else if (data.operatingMargin < 20) {
        risks.push({
            level: 'medium',
            icon: '🟡',
            title: 'Moderate Operating Margin',
            description: `Operating margin of ${data.operatingMargin.toFixed(1)}% is acceptable but could be improved for better resilience.`
        });
    } else {
        risks.push({
            level: 'low',
            icon: '🟢',
            title: 'Strong Operating Margin',
            description: `Operating margin of ${data.operatingMargin.toFixed(1)}% indicates healthy profitability and cost control.`
        });
    }

    // Payback period risk
    if (!data.paybackMonth) {
        risks.push({
            level: 'high',
            icon: '🔴',
            title: 'No Payback Within Horizon',
            description: `Initial investment won't be recovered within ${data.timeHorizon} months. Consider extending time horizon or improving profitability.`
        });
    } else if (data.paybackMonth > data.timeHorizon / 2) {
        risks.push({
            level: 'medium',
            icon: '🟡',
            title: 'Long Payback Period',
            description: `Payback period of ${data.paybackMonth} months is relatively long. Capital is tied up for extended period.`
        });
    } else {
        risks.push({
            level: 'low',
            icon: '🟢',
            title: 'Quick Payback',
            description: `Payback period of ${data.paybackMonth} months allows for quick capital recovery and reinvestment.`
        });
    }

    // Market risk
    if (data.marketRisk >= 1.2) {
        risks.push({
            level: 'high',
            icon: '⚠️',
            title: 'High Market Risk',
            description: 'Operating in high-risk market conditions. NPV calculations adjusted for elevated uncertainty.'
        });
    } else if (data.marketRisk >= 1.0) {
        risks.push({
            level: 'medium',
            icon: '⚠️',
            title: 'Moderate Market Risk',
            description: 'Medium market risk environment. Monitor market conditions and competitive landscape.'
        });
    } else {
        risks.push({
            level: 'low',
            icon: '✅',
            title: 'Low Market Risk',
            description: 'Stable market conditions provide favorable environment for predictable returns.'
        });
    }

    // NPV risk
    if (data.npv < 0) {
        risks.push({
            level: 'high',
            icon: '🔴',
            title: 'Negative NPV',
            description: 'Project destroys value when accounting for time value of money and risk. Reconsider investment.'
        });
    } else if (data.npv < 10000) {
        risks.push({
            level: 'medium',
            icon: '🟡',
            title: 'Low NPV',
            description: 'Net Present Value is positive but modest. Returns may not justify the risk and effort.'
        });
    } else {
        risks.push({
            level: 'low',
            icon: '🟢',
            title: 'Positive NPV',
            description: `Strong NPV indicates project creates value. Risk-adjusted returns justify the investment.`
        });
    }

    // Render risks
    riskAnalysis.innerHTML = risks.map(risk => `
        <div class="risk-item risk-${risk.level}">
            <div class="risk-icon">${risk.icon}</div>
            <div class="risk-content">
                <div class="risk-title">${risk.title}</div>
                <div class="risk-description">${risk.description}</div>
            </div>
        </div>
    `).join('');
}

// Save scenario
function saveScenario() {
    const businessName = document.getElementById('businessName').value || 'Unnamed Business';
    const timestamp = new Date().toISOString();

    const scenario = {
        id: Date.now(),
        name: businessName,
        date: timestamp,
        data: {
            businessName: businessName,
            timeHorizon: document.getElementById('timeHorizon').value,
            currency: document.getElementById('currency').value,
            fixedCosts: getCosts('fixedCostsList'),
            variableCosts: getCosts('variableCostsList'),
            oneTimeCosts: getCosts('oneTimeCostsList'),
            unitsSold: document.getElementById('unitsSold').value,
            pricePerUnit: document.getElementById('pricePerUnit').value,
            revenueGrowth: document.getElementById('revenueGrowth').value,
            inflationRate: document.getElementById('inflationRate').value,
            discountRate: document.getElementById('discountRate').value,
            taxRate: document.getElementById('taxRate').value,
            marketRisk: document.getElementById('marketRisk').value
        }
    };

    scenarios.push(scenario);
    localStorage.setItem('costSimulatorScenarios', JSON.stringify(scenarios));
    loadScenarios();
    alert('Scenario saved successfully!');
}

// Load scenarios
function loadScenarios() {
    const scenariosList = document.getElementById('scenariosList');

    if (scenarios.length === 0) {
        scenariosList.innerHTML = '<p style="color: #64748b; text-align: center;">No saved scenarios</p>';
        return;
    }

    scenariosList.innerHTML = scenarios.map(scenario => {
        const date = new Date(scenario.date);
        const dateStr = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();

        return `
            <div class="scenario-item">
                <div>
                    <div class="scenario-name">${scenario.name}</div>
                    <div class="scenario-date">${dateStr}</div>
                </div>
                <div class="scenario-buttons">
                    <button class="btn-load" onclick="loadScenario(${scenario.id})">Load</button>
                    <button class="btn-delete" onclick="deleteScenario(${scenario.id})">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

// Load specific scenario
function loadScenario(id) {
    const scenario = scenarios.find(s => s.id === id);
    if (!scenario) return;

    const data = scenario.data;

    // Load basic parameters
    document.getElementById('businessName').value = data.businessName;
    document.getElementById('timeHorizon').value = data.timeHorizon;
    document.getElementById('currency').value = data.currency;
    document.getElementById('unitsSold').value = data.unitsSold;
    document.getElementById('pricePerUnit').value = data.pricePerUnit;
    document.getElementById('revenueGrowth').value = data.revenueGrowth;
    document.getElementById('inflationRate').value = data.inflationRate;
    document.getElementById('discountRate').value = data.discountRate;
    document.getElementById('taxRate').value = data.taxRate;
    document.getElementById('marketRisk').value = data.marketRisk;

    // Load costs
    loadCostsList('fixedCostsList', data.fixedCosts);
    loadCostsList('variableCostsList', data.variableCosts);
    loadCostsList('oneTimeCostsList', data.oneTimeCosts);

    calculate();
    alert('Scenario loaded successfully!');
}

// Helper to load costs list
function loadCostsList(listId, costs) {
    const list = document.getElementById(listId);
    list.innerHTML = '';

    costs.forEach(cost => {
        const item = document.createElement('div');
        item.className = 'cost-item';
        item.innerHTML = `
            <input type="text" placeholder="Cost name" class="cost-name" value="${cost.name}">
            <input type="number" placeholder="Amount" class="cost-amount" value="${cost.amount}" step="0.01">
            <button class="btn-remove">×</button>
        `;
        list.appendChild(item);

        const inputs = item.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('change', calculate);
        });
    });
}

// Delete scenario
function deleteScenario(id) {
    if (!confirm('Are you sure you want to delete this scenario?')) return;

    scenarios = scenarios.filter(s => s.id !== id);
    localStorage.setItem('costSimulatorScenarios', JSON.stringify(scenarios));
    loadScenarios();
}

// Export data
function exportData() {
    const businessName = document.getElementById('businessName').value || 'cost-simulator';
    const timestamp = new Date().toISOString().split('T')[0];

    // Gather all metrics
    const report = {
        businessName: businessName,
        generatedDate: new Date().toISOString(),
        parameters: {
            timeHorizon: document.getElementById('timeHorizon').value,
            currency: document.getElementById('currency').value,
            unitsSold: document.getElementById('unitsSold').value,
            pricePerUnit: document.getElementById('pricePerUnit').value,
            revenueGrowth: document.getElementById('revenueGrowth').value,
            inflationRate: document.getElementById('inflationRate').value,
            discountRate: document.getElementById('discountRate').value,
            taxRate: document.getElementById('taxRate').value,
            marketRisk: document.getElementById('marketRisk').value
        },
        costs: {
            fixed: getCosts('fixedCostsList'),
            variable: getCosts('variableCostsList'),
            oneTime: getCosts('oneTimeCostsList')
        },
        metrics: {
            totalFixedCosts: document.getElementById('totalFixedCosts').textContent,
            totalVariableCosts: document.getElementById('totalVariableCosts').textContent,
            monthlyRevenue: document.getElementById('monthlyRevenue').textContent,
            grossMargin: document.getElementById('grossMargin').textContent,
            breakEvenUnits: document.getElementById('breakEvenUnits').textContent,
            netProfit: document.getElementById('netProfit').textContent,
            roi: document.getElementById('roi').textContent,
            paybackPeriod: document.getElementById('paybackPeriod').textContent,
            npv: document.getElementById('npv').textContent,
            cumulativeProfit: document.getElementById('cumulativeProfit').textContent,
            costPerUnit: document.getElementById('costPerUnit').textContent,
            operatingMargin: document.getElementById('operatingMargin').textContent
        }
    };

    // Create downloadable JSON file
    const dataStr = JSON.stringify(report, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${businessName}-${timestamp}.json`;
    link.click();
    URL.revokeObjectURL(url);

    alert('Financial report exported successfully!');
}
