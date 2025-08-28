import React, { useState } from 'react';
import AccountsPage from './AccountsPage';
// import { AccountsPage } from './AccountsPage';
// import { TransactionsPage } from './TransactionsPage';
// import { BudgetPage } from './BudgetPage';
// import { SavingsPage } from './SavingsPage';
// import { CardsPage } from './CardsPage';
// import { SettingsPage } from './SettingsPage';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  BsWallet, BsPiggyBank, BsGraphUp, BsArrowUpCircle, 
  BsArrowDownCircle, BsFileText, BsCreditCard, BsShield,
  BsBell, BsSearch, BsFilter, BsCurrencyRupee, BsGraphDown,
  BsBoxArrowInRight, BsCash, BsLightning, BsPhone
} from 'react-icons/bs';
import { BiTransfer } from 'react-icons/bi';
import { FaMoneyCheckAlt, FaPiggyBank } from 'react-icons/fa';
const BankingDashboard = () => {
  const navigate = useNavigate();
const location = useLocation();

// Determine active tab based on current route
const getActiveTab = () => {
  if (location.pathname === '/accounts') return 'accounts';
  if (location.pathname === '/transactions') return 'transactions';
  if (location.pathname === '/budget') return 'budget';
  if (location.pathname === '/savings') return 'savings';
  if (location.pathname === '/cards') return 'cards';
  if (location.pathname === '/settings') return 'settings';
  return 'dashboard';
};

const activeTab = getActiveTab();

// Navigation handler
const handleNavigation = (path) => {
  navigate(path);
};
  const [accountActivities, setAccountActivities] = useState([
    { id: 1, date: "28 Aug", type: "Deposit", amount: "₹5,000", status: "Completed", category: "Income", time: "10:24 AM" },
    { id: 2, date: "27 Aug", type: "Withdrawal", amount: "₹2,000", status: "Completed", category: "Shopping", time: "11:30 AM" },
    { id: 3, date: "26 Aug", type: "Transfer", amount: "₹2,500", status: "Pending", category: "Transfer", time: "02:15 PM" },
    { id: 4, date: "25 Aug", type: "Subscription", amount: "₹999", status: "Completed", category: "Entertainment", time: "08:45 PM" },
    { id: 5, date: "24 Aug", type: "Deposit", amount: "₹7,500", status: "Completed", category: "Income", time: "09:15 AM" },
  ]);

  const [quickActions] = useState([
    { id: 1, title: "Send Money", icon: <BsArrowUpCircle />, color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { id: 2, title: "Pay Bills", icon: <FaMoneyCheckAlt />, color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" },
    { id: 3, title: "Mobile Top-up", icon: <BsPhone />, color: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)" },
    { id: 4, title: "Savings Goal", icon: <FaPiggyBank />, color: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)" },
  ]);

  const [spendingData] = useState([
    { category: "Shopping", amount: "₹8,400", percentage: 35, color: "#4facfe" },
    { category: "Food", amount: "₹6,200", percentage: 26, color: "#00f2fe" },
    { category: "Entertainment", amount: "₹4,500", percentage: 19, color: "#43e97b" },
    { category: "Transport", amount: "₹3,200", percentage: 13, color: "#fa709a" },
    { category: "Other", amount: "₹1,700", percentage: 7, color: "#ff9a9e" },
  ]);

  const [budgetData] = useState([
    { category: "Home & Rent", spent: "₹15,000", budget: "₹20,000", percentage: 75, color: "success" },
    { category: "Food & Dining", spent: "₹6,200", budget: "₹8,000", percentage: 78, color: "info" },
    { category: "Transportation", spent: "₹3,200", budget: "₹5,000", percentage: 64, color: "warning" },
    { category: "Entertainment", spent: "₹4,500", budget: "₹6,000", percentage: 75, color: "danger" },
  ]);

  const [savingsGoals] = useState([
    { goal: "New Car", target: "₹500,000", saved: "₹175,000", percentage: 35, deadline: "Dec 2023" },
    { goal: "Vacation", target: "₹100,000", saved: "₹42,000", percentage: 42, deadline: "Aug 2023" },
    { goal: "Emergency Fund", target: "₹200,000", saved: "₹120,000", percentage: 60, deadline: "Oct 2023" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredActivities = accountActivities.filter(activity => {
    const matchesSearch = activity.type.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          activity.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || activity.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (

    <div className="main-content">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="search-bar">
          <BsSearch className="text-muted" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="user-section">
          <div className="notifications">
            <BsBell />
            <span className="notification-dot"></span>
          </div>
          <div className="user-profile">
            <div>
              <span className="user-name">Alex Johnson</span>
              <span className="user-status">Premium Account</span>
            </div>
            <div className="user-avatar">AJ</div>
          </div>
        </div>
      </div>

      {/* Account Summary */}
     
      <div className="row">
        <div className="col-md-4">
          <div className="stats-card primary">
            <div className="stats-icon"><BsWallet /></div>
            <h5>Total Balance</h5>
            <h2>₹85,250</h2>
            <p><BsArrowUpCircle /> 5.2% from last month</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stats-card secondary">
            <div className="stats-icon"><BsArrowDownCircle /></div>
            <h5>Income</h5>
            <h2>₹45,200</h2>
            <p><BsArrowUpCircle /> 3.1% from last month</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stats-card accent">
            <div className="stats-icon"><BsArrowUpCircle /></div>
            <h5>Expenses</h5>
            <h2>₹12,500</h2>
            <p><BsArrowDownCircle /> 2.4% from last month</p>
          </div>
        </div>
      </div>

      {/* Quick Actions and Content Area */}
      <div className="row">
        <div className="col-lg-8">
          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <h5>Quick Actions</h5>
              <button className="btn btn-sm">View All</button>
            </div>
            <div className="card-body">
              <div className="quick-actions-grid">
                {quickActions.map(action => (
                  <div key={action.id} className="action-btn" style={{background: action.color}}>
                    <div className="action-icon">{action.icon}</div>
                    <span>{action.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="card">
            <div className="card-header">
              <h5>Recent Transactions</h5>
              <div className="filter-section">
                <select 
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
                <button className="btn btn-outline">
                  <BsFilter /> Filter
                </button>
              </div>
            </div>
            <div className="card-body">
              {filteredActivities.map(activity => (
                <div key={activity.id} className="transaction-item">
                  <div className={`transaction-icon ${activity.type === "Deposit" ? "income" : "expense"}`}>
                    {activity.type === "Deposit" ? <BsArrowDownCircle /> : <BsArrowUpCircle />}
                  </div>
                  <div className="transaction-details">
                    <h6>{activity.type}</h6>
                    <span>{activity.date} • {activity.time}</span>
                  </div>
                  <div className="transaction-category">
                    <span className="category-badge">{activity.category}</span>
                  </div>
                  <div className={`transaction-amount ${activity.type === "Deposit" ? "text-income" : "text-expense"}`}>
                    {activity.amount}
                  </div>
                  <div className="transaction-status">
                    <span className={`status-badge ${activity.status === "Completed" ? "completed" : "pending"}`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          {/* Spending Analytics */}
          <div className="card">
            <div className="card-header">
              <h5>Spending Analytics</h5>
            </div>
            <div className="card-body">
              {spendingData.map((item, index) => (
                <div key={index} className="spending-item">
                  <div className="spending-header">
                    <span className="spending-category">{item.category}</span>
                    <span className="spending-amount">{item.amount}</span>
                  </div>
                  <div className="progress">
                    <div 
                      className="progress-bar" 
                      style={{ 
                        width: `${item.percentage}%`,
                        backgroundColor: item.color
                      }}
                    ></div>
                  </div>
                  <div className="spending-percentage">{item.percentage}% of total spending</div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget Progress */}
          <div className="card">
            <div className="card-header">
              <h5>Monthly Budget</h5>
            </div>
            <div className="card-body">
              {budgetData.map((item, index) => (
                <div key={index} className="budget-item">
                  <div className="budget-header">
                    <span className="budget-category">{item.category}</span>
                    <span className="budget-amount">{item.spent} / {item.budget}</span>
                  </div>
                  <div className="progress">
                    <div 
                      className={`progress-bar bg-${item.color}`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Savings Goals */}
          <div className="card">
            <div className="card-header">
              <h5>Savings Goals</h5>
            </div>
            <div className="card-body">
              {savingsGoals.map((goal, index) => (
                <div key={index} className="savings-item">
                  <div className="savings-header">
                    <span className="savings-goal">{goal.goal}</span>
                    <span className="savings-target">{goal.saved} / {goal.target}</span>
                  </div>
                  <div className="progress">
                    <div 
                      className="progress-bar bg-success"
                      style={{ width: `${goal.percentage}%` }}
                    ></div>
                  </div>
                  <div className="savings-details">
                    <span className="savings-percentage">{goal.percentage}% achieved</span>
                    <span className="savings-deadline">Target: {goal.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


      <style jsx>{`
      .col-md-4 {
  margin-bottom: 20px;
}

        .dashboard-container {
          display: flex;
          min-height: 100vh;
          background-color: #f5f7fb;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .sidebar {
          width: 250px;
          background: linear-gradient(180deg, #4361ee 0%, #3a0ca3 100%);
          color: white;
          padding: 20px 0;
        }
        
        .sidebar-brand {
          padding: 0 20px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin-bottom: 20px;
        }
        
        .sidebar-menu {
          list-style: none;
          padding: 0;
        }
        
        .sidebar-menu li {
          padding: 12px 20px;
          margin: 5px 0;
          border-left: 4px solid transparent;
          transition: all 0.3s;
          cursor: pointer;
          display: flex;
          align-items: center;
        }
        
        .sidebar-menu li:hover, .sidebar-menu li.active {
          background: rgba(255, 255, 255, 0.1);
          border-left: 4px solid white;
        }
        
        .sidebar-menu li svg {
          width: 20px;
          margin-right: 10px;
        }
        
        .sidebar-support {
          padding: 0 15px;
          margin-top: 30px;
        }
        
        .support-card {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 15px;
          text-align: center;
        }
        
        .support-icon {
          font-size: 24px;
          margin-bottom: 10px;
        }
        
        .support-card h6 {
          margin-bottom: 5px;
        }
        
        .support-card p {
          font-size: 14px;
          margin-bottom: 15px;
        }
        
        .support-card button {
          width: 100%;
        }
        
        .main-content {
          flex: 1;
          padding: 20px;
        }
        
        .top-bar {
          background: white;
          border-radius: 10px;
          padding: 15px 20px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .search-bar {
          background: #f5f7fb;
          border-radius: 20px;
          padding: 8px 15px;
          width: 300px;
          display: flex;
          align-items: center;
        }
        
        .search-bar input {
          border: none;
          background: transparent;
          width: 100%;
          padding: 0 10px;
          outline: none;
        }
        
        .user-section {
          display: flex;
          align-items: center;
        }
        
        .notifications {
          position: relative;
          margin-right: 20px;
          font-size: 18px;
          color: #6c757d;
        }
        
        .notification-dot {
          position: absolute;
          top: -5px;
          right: -5px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #f72585;
        }
        
        .user-profile {
          display: flex;
          align-items: center;
        }
        
        .user-name {
          display: block;
          font-weight: 600;
        }
        
        .user-status {
          font-size: 12px;
          color: #6c757d;
        }
        
        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #4361ee;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 15px;
          font-weight: bold;
        }
        
        .stats-card {
          color: white;
          padding: 20px;
          border-radius: 15px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          margin-bottom: 20px;
          height: 100%;
        }
        
        .stats-card.primary {
          background: linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%);
        }
        
        .stats-card.secondary {
          background: linear-gradient(135deg, #4cc9f0 0%, #4895ef 100%);
        }
        
        .stats-card.accent {
          background: linear-gradient(135deg, #f72585 0%, #b5179e 100%);
        }
        
        .stats-icon {
          width: 50px;
          height: 50px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          background: rgba(255, 255, 255, 0.2);
          margin-bottom: 15px;
        }
        
        .stats-card h5 {
          margin-bottom: 5px;
          font-size: 14px;
          opacity: 0.9;
        }
        
        .stats-card h2 {
          margin-bottom: 5px;
          font-weight: 700;
        }
        
        .stats-card p {
          margin-bottom: 0;
          font-size: 14px;
          display: flex;
          align-items: center;
        }
        
        .stats-card p svg {
          margin-right: 5px;
        }
        
        .card {
          background: white;
          border-radius: 15px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
          overflow: hidden;
        }
        
        .card-header {
          padding: 15px 20px;
          border-bottom: 1px solid #e9ecef;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .card-header h5 {
          margin: 0;
          font-weight: 600;
        }
        
        .card-body {
          padding: 20px;
        }
        
        .quick-actions-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }
        
        .action-btn {
          padding: 15px;
          border-radius: 10px;
          color: white;
          text-align: center;
          cursor: pointer;
          transition: transform 0.2s;
        }
        
        .action-btn:hover {
          transform: translateY(-3px);
        }
        
        .action-icon {
          font-size: 24px;
          margin-bottom: 8px;
        }
        
        .filter-section {
          display: flex;
          align-items: center;
        }
        
        .filter-section select {
          margin-right: 10px;
          width: 120px;
        }
        
        .transaction-item {
          display: flex;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid #e9ecef;
        }
        
        .transaction-item:last-child {
          border-bottom: none;
        }
        
        .transaction-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
          font-size: 16px;
        }
        
        .transaction-icon.income {
          background: rgba(76, 201, 240, 0.1);
          color: #4cc9f0;
        }
        
        .transaction-icon.expense {
          background: rgba(247, 37, 133, 0.1);
          color: #f72585;
        }
        
        .transaction-details {
          flex: 1;
        }
        
        .transaction-details h6 {
          margin: 0;
          font-weight: 600;
        }
        
        .transaction-details span {
          font-size: 12px;
          color: #6c757d;
        }
        
        .transaction-category {
          margin: 0 15px;
        }
        
        .category-badge {
          background: #f8f9fa;
          padding: 5px 10px;
          border-radius: 15px;
          font-size: 12px;
          color: #6c757d;
        }
        
        .transaction-amount {
          font-weight: 600;
          margin: 0 15px;
        }
        
        .text-income {
          color: #4cc9f0;
        }
        
        .text-expense {
          color: #f72585;
        }
        
        .status-badge {
          padding: 5px 10px;
          border-radius: 15px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .status-badge.completed {
          background: rgba(76, 201, 240, 0.1);
          color: #4cc9f0;
        }
        
        .status-badge.pending {
          background: rgba(247, 37, 133, 0.1);
          color: #f72585;
        }
        
        .spending-item, .budget-item, .savings-item {
          margin-bottom: 15px;
        }
        
        .spending-item:last-child, .budget-item:last-child, .savings-item:last-child {
          margin-bottom: 0;
        }
        
        .spending-header, .budget-header, .savings-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;
        }
        
        .spending-category, .budget-category, .savings-goal {
          font-weight: 600;
          font-size: 14px;
        }
        
        .spending-amount, .budget-amount, .savings-target {
          font-size: 14px;
          color: #6c757d;
        }
        
        .progress {
          height: 8px;
          border-radius: 4px;
          background: #e9ecef;
          margin-bottom: 5px;
        }
        
        .progress-bar {
          border-radius: 4px;
        }
        
        .spending-percentage {
          font-size: 12px;
          color: #6c757d;
        }
        
        .savings-details {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #6c757d;
        }
        
        @media (max-width: 992px) {
          .sidebar {
            width: 70px;
          }
          
          .sidebar-brand span, .sidebar-menu li span {
            display: none;
          }
          
          .sidebar-support {
            display: none;
          }
        }
        
        @media (max-width: 768px) {
          .quick-actions-grid {
            grid-template-columns: 1fr;
          }
          
          .search-bar {
            width: 200px;
          }
        }
      `}</style>
    </div>
  );
};
export default BankingDashboard;