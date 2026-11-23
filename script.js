const STORAGE_KEY = 'financeflow_transactions';

const form = document.getElementById('transaction-form');
const filterButtons = document.querySelectorAll('.pill-btn');

let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let expenseChart = null;
let currentFilter = 'all';

function formatCurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function saveTransactions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function updateApp() {
    updateSummary();
    renderTransactions();
    updateChart();
}

function updateSummary() {
    const income = transactions
        .filter(item => item.type === 'income')
        .reduce((total, item) => total + item.value, 0);

    const expense = transactions
        .filter(item => item.type === 'expense')
        .reduce((total, item) => total + item.value, 0);

    const balance = income - expense;

    document.getElementById('income-display').textContent = formatCurrency(income);
    document.getElementById('expense-display').textContent = formatCurrency(expense);
    document.getElementById('balance-display').textContent = formatCurrency(balance);
}

function renderTransactions() {
    const list = document.getElementById('transaction-list');
    const emptyMessage = document.getElementById('empty-message');

    list.innerHTML = '';

    const filteredTransactions = transactions.filter(item => {
        if (currentFilter === 'all') return true;
        return item.type === currentFilter;
    });

    if (filteredTransactions.length === 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';
    }

    filteredTransactions.forEach(item => {
        const li = document.createElement('li');
        li.classList.add('transaction-item', item.type);

        const sign = item.type === 'income' ? '+' : '-';

        li.innerHTML = `
            <div class="transaction-info">
                <strong>${item.description}</strong>
                <span class="transaction-category">${item.category}</span>
            </div>
            <div class="transaction-actions">
                <span class="transaction-amount ${item.type}">${sign} ${formatCurrency(item.value)}</span>
                <button type="button" class="delete-btn" onclick="removeTransaction(${item.id})">Excluir</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function removeTransaction(id) {
    transactions = transactions.filter(item => item.id !== id);
    saveTransactions();
    updateApp();
}

function updateChart() {
    const ctx = document.getElementById('expense-chart');
    const emptyChartMessage = document.getElementById('chart-empty-message');
    const expenses = transactions.filter(item => item.type === 'expense');

    if (expenses.length === 0) {
        ctx.style.display = 'none';
        emptyChartMessage.style.display = 'block';
        if (expenseChart) {
            expenseChart.destroy();
            expenseChart = null;
        }
        return;
    }

    ctx.style.display = 'block';
    emptyChartMessage.style.display = 'none';

    const categoryTotals = {};
    expenses.forEach(item => {
        categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.value;
    });

    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#e89ab3',
                    '#c45d7b',
                    '#f4c2d1',
                    '#9b6a79',
                    '#ff85a1',
                    '#7a4958'
                ],
                borderWidth: 3,
                borderColor: '#18151c'
            }]
        },
        options: {
            responsive: true,
            cutout: '68%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#f5f2f7',
                        padding: 16,
                        font: {
                            family: 'Plus Jakarta Sans',
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const description = document.getElementById('description').value.trim();
    const value = parseFloat(document.getElementById('value').value);
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;

    if (description === '' || isNaN(value) || value <= 0 || type === '' || category === '') {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    const newTransaction = {
        id: Date.now(),
        description,
        value,
        type,
        category
    };

    transactions.push(newTransaction);
    saveTransactions();
    form.reset();
    updateApp();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.getAttribute('data-filter');
        renderTransactions();
    });
});

updateApp();