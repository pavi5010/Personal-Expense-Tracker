class ExpenseTracker {
    constructor() {
        this.expenses = this.loadExpenses();
        this.initializeEventListeners();
        this.updateDisplay();
        this.setTodayAsDefault();
    }

    loadExpenses() {
        // Initialize with empty array - no localStorage in this environment
        return [];
    }

    saveExpenses() {
            // Data will persist in memory during the session
            // In a real environment, you would use localStorage here
    }

    setTodayAsDefault() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
    }

    initializeEventListeners() {
        const form = document.getElementById('expense-form');
        form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.addExpense();
        });
    }

            addExpense() {
                const description = document.getElementById('description').value;
                const amount = parseFloat(document.getElementById('amount').value);
                const category = document.getElementById('category').value;
                const date = document.getElementById('date').value;

                if (!description || !amount || !category || !date) {
                    alert('Please fill in all fields');
                    return;
                }

                const expense = {
                    id: Date.now(),
                    description,
                    amount,
                    category,
                    date,
                    timestamp: new Date().toISOString()
                };

                this.expenses.unshift(expense); // Add to beginning of array
                this.saveExpenses();
                this.updateDisplay();
                this.resetForm();
            }

            deleteExpense(id) {
                if (confirm('Are you sure you want to delete this expense?')) {
                    this.expenses = this.expenses.filter(expense => expense.id !== id);
                    this.saveExpenses();
                    this.updateDisplay();
                }
            }

            resetForm() {
                document.getElementById('expense-form').reset();
                this.setTodayAsDefault();
            }

            updateDisplay() {
                this.updateStats();
                this.updateExpensesList();
            }

            updateStats() {
                const total = this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
                const count = this.expenses.length;
                const average = count > 0 ? total / count : 0;

                document.getElementById('total-expenses').textContent = `$${total.toFixed(2)}`;
                document.getElementById('expense-count').textContent = count;
                document.getElementById('average-expense').textContent = `$${average.toFixed(2)}`;
            }

            updateExpensesList() {
                const container = document.getElementById('expenses-list');
                
                if (this.expenses.length === 0) {
                    container.innerHTML = '<div class="no-expenses">No expenses added yet. Add your first expense above!</div>';
                    return;
                }

                const html = this.expenses.map(expense => `
                    <div class="expense-item">
                        <div class="expense-details">
                            <div class="expense-description">${expense.description}</div>
                            <div class="expense-meta">${expense.category} • ${this.formatDate(expense.date)}</div>
                        </div>
                        <div style="display: flex; align-items: center;">
                            <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
                            <button class="delete-btn" onclick="tracker.deleteExpense(${expense.id})">Delete</button>
                        </div>
                    </div>
                `).join('');

                container.innerHTML = html;
            }

            formatDate(dateString) {
                const date = new Date(dateString);
                return date.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                });
            }
        }

        // Initialize the expense tracker
        const tracker = new ExpenseTracker();
