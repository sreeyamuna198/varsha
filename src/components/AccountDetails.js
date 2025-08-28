import React, { useState } from "react";
import { 
  BsWallet, BsPiggyBank, BsGraphUp, BsArrowUpCircle, 
  BsArrowDownCircle, BsFileText, BsCreditCard, BsShield,
  BsBell, BsSearch, BsFilter, BsCurrencyRupee, BsGraphDown
} from "react-icons/bs";
import { BiTransfer } from "react-icons/bi";
import { FaMoneyCheckAlt, FaPiggyBank } from "react-icons/fa";

const AccountDetails = () => {
  const [accountActivities, setAccountActivities] = useState([
    { id: 1, date: "28 Aug", type: "Deposit", amount: "₹5000", status: "Completed", category: "Income" },
    { id: 2, date: "27 Aug", type: "Withdrawal", amount: "₹2000", status: "Completed", category: "Shopping" },
    { id: 3, date: "26 Aug", type: "Transfer", amount: "₹2500", status: "Pending", category: "Transfer" },
    { id: 4, date: "25 Aug", type: "Subscription", amount: "₹999", status: "Completed", category: "Entertainment" },
    { id: 5, date: "24 Aug", type: "Deposit", amount: "₹7500", status: "Completed", category: "Income" },
  ]);

  const [quickActions] = useState([
    { id: 1, title: "Send Money", icon: <BsArrowUpCircle />, color: "linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)" },
    { id: 2, title: "Pay Bills", icon: <FaMoneyCheckAlt />, color: "linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)" },
    { id: 3, title: "Top Up", icon: <BsCreditCard />, color: "linear-gradient(90deg, #ff9a9e 0%, #fad0c4 100%)" },
    { id: 4, title: "Savings Goal", icon: <FaPiggyBank />, color: "linear-gradient(90deg, #a18cd1 0%, #fbc2eb 100%)" },
  ]);

  const [spendingData] = useState([
    { category: "Shopping", amount: "₹8,400", percentage: 35, color: "#4facfe" },
    { category: "Food", amount: "₹6,200", percentage: 26, color: "#00f2fe" },
    { category: "Entertainment", amount: "₹4,500", percentage: 19, color: "#43e97b" },
    { category: "Transport", amount: "₹3,200", percentage: 13, color: "#fa709a" },
    { category: "Other", amount: "₹1,700", percentage: 7, color: "#ff9a9e" },
  ]);

  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredActivities = accountActivities.filter(activity => {
    const matchesSearch = activity.type.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          activity.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === "all" || activity.status.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  return (
    <div style={{ marginLeft: '220px', padding: '20px', backgroundColor: '#f5f7fb', minHeight: '100vh' }}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-primary fw-bold">My Accounts</h2>
          <p className="text-muted">Welcome back! Here's your financial overview</p>
        </div>
        <div className="d-flex gap-3">
          <div className="position-relative">
            <BsSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            <input 
              type="text" 
              className="form-control rounded-pill ps-5" 
              placeholder="Search transactions..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-outline-primary position-relative rounded-circle">
            <BsBell />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">3</span>
          </button>
        </div>
      </div>

      {/* Account Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card shadow-lg rounded-4 border-0 p-4 text-white" style={{ background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" }}>
            <div className="d-flex justify-content-between align-items-start">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-white p-2 rounded-3" style={{ color: "#4facfe" }}>
                  <BsWallet size={25} />
                </div>
                <div>
                  <h6 className="mb-1">Current Balance</h6>
                  <p className="display-6 fw-bold mb-0">₹45,200</p>
                </div>
              </div>
              <span className="badge bg-light text-primary">+2.5%</span>
            </div>
            <div className="mt-3">
              <small>**** **** **** 4567</small>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-lg rounded-4 border-0 p-4 text-white" style={{ background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" }}>
            <div className="d-flex justify-content-between align-items-start">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-white p-2 rounded-3" style={{ color: "#43e97b" }}>
                  <BsPiggyBank size={25} />
                </div>
                <div>
                  <h6 className="mb-1">Savings</h6>
                  <p className="display-6 fw-bold mb-0">₹12,000</p>
                </div>
              </div>
              <span className="badge bg-light text-success">+4.2%</span>
            </div>
            <div className="mt-3">
              <small>Monthly goal: ₹15,000</small>
              <div className="progress mt-1 bg-white bg-opacity-50" style={{ height: '6px' }}>
                <div className="progress-bar bg-white" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-lg rounded-4 border-0 p-4 text-white" style={{ background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" }}>
            <div className="d-flex justify-content-between align-items-start">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-white p-2 rounded-3" style={{ color: "#fa709a" }}>
                  <BsGraphUp size={25} />
                </div>
                <div>
                  <h6 className="mb-1">Investments</h6>
                  <p className="display-6 fw-bold mb-0">₹8,500</p>
                </div>
              </div>
              <span className="badge bg-light text-warning">-1.2%</span>
            </div>
            <div className="mt-3">
              <small>YTD return: ₹1,200</small>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Left Column - Quick Actions and Spending Insights */}
        <div className="col-lg-6">
          {/* Quick Actions */}
          <div className="card shadow-lg rounded-4 border-0 p-4 mb-4">
            <h5 className="text-secondary mb-3 d-flex align-items-center gap-2">
              <BsShield /> Quick Actions
            </h5>
            <div className="row">
              {quickActions.map(action => (
                <div key={action.id} className="col-6 mb-3">
                  <button 
                    className="btn w-100 py-3 text-white d-flex flex-column align-items-center gap-2 rounded-4" 
                    style={{ background: action.color }}
                  >
                    <span className="fs-4">{action.icon}</span>
                    <span>{action.title}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Spending Insights */}
          <div className="card shadow-lg rounded-4 border-0 p-4">
            <h5 className="text-secondary mb-3 d-flex align-items-center gap-2">
              <BsGraphDown /> Spending Insights
            </h5>
            {spendingData.map((item, index) => (
              <div key={index} className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="fw-medium">{item.category}</span>
                  <span className="text-muted">{item.amount}</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div 
                    className="progress-bar" 
                    role="progressbar" 
                    style={{ 
                      width: `${item.percentage}%`,
                      backgroundColor: item.color
                    }}
                  ></div>
                </div>
                <small className="text-muted">{item.percentage}% of total spending</small>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Recent Activities */}
        <div className="col-lg-6">
          <div className="card shadow-lg rounded-4 border-0 p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="text-secondary mb-0 d-flex align-items-center gap-2">
                <BsFileText /> Recent Activities
              </h5>
              <div className="d-flex gap-2">
                <select 
                  className="form-select form-select-sm" 
                  value={activeTab}
                  onChange={(e) => setActiveTab(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
                <button className="btn btn-outline-secondary btn-sm d-flex align-items-center">
                  <BsFilter /> Filter
                </button>
              </div>
            </div>
            
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredActivities.map((activity) => (
                    <tr key={activity.id}>
                      <td>
                        <div className="fw-medium">{activity.date}</div>
                        <small className="text-muted">10:24 AM</small>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          {activity.type === "Deposit" ? 
                            <BsArrowUpCircle className="text-success" /> : 
                            <BsArrowDownCircle className="text-danger" />
                          }
                          {activity.type}
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-light text-dark">{activity.category}</span>
                      </td>
                      <td className={activity.type === "Deposit" ? "text-success fw-medium" : "text-danger fw-medium"}>
                        {activity.amount}
                      </td>
                      <td>
                        <span className={`badge ${activity.status === "Completed" ? "bg-success" : "bg-warning text-dark"}`}>
                          {activity.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredActivities.length === 0 && (
                <div className="text-center py-4 text-muted">
                  No transactions found
                </div>
              )}
            </div>
            
            <div className="mt-3 text-center">
              <button className="btn btn-outline-primary">View All Transactions</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDetails;