// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const mockAccounts = [
//   {
//     id: 1,
//     name: 'Checking Account',
//     type: 'Checking',
//     balance: 2450.75,
//     accountNumber: '1234567890',
//     transactions: [
//       { id: 1, date: '2025-08-25', description: 'Grocery Store', amount: -45.0 },
//       { id: 2, date: '2025-08-24', description: 'Salary', amount: 3000.0 },
//       { id: 3, date: '2025-08-23', description: 'Coffee Shop', amount: -5.25 },
//       { id: 4, date: '2025-08-22', description: 'Gas Station', amount: -60.0 },
//       { id: 5, date: '2025-08-21', description: 'Electric Bill', amount: -120.50 },
//     ],
//   },
//   {
//     id: 2,
//     name: 'Savings Account',
//     type: 'Savings',
//     balance: 10230.5,
//     accountNumber: '9876543210',
//     transactions: [
//       { id: 1, date: '2025-08-20', description: 'Interest', amount: 50.0 },
//       { id: 2, date: '2025-08-19', description: 'Deposit', amount: 500.0 },
//     ],
//   },
// ];

// const styles = {
//   page: {
//     maxWidth: 900,
//     margin: '40px auto',
//     fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//     color: '#333',
//     padding: '0 20px',
//   },
//   backButton: {
//     marginBottom: 20,
//     padding: '8px 16px',
//     backgroundColor: '#0077FF',
//     color: '#fff',
//     border: 'none',
//     borderRadius: 6,
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: 14,
//     transition: 'background-color 0.3s ease',
//   },
//   backButtonHover: {
//     backgroundColor: '#005fcc',
//   },
//   accountCard: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
//     padding: 20,
//     marginBottom: 30,
//     transition: 'transform 0.3s ease, box-shadow 0.3s ease',
//     cursor: 'pointer',
//   },
//   accountCardHover: {
//     transform: 'translateY(-8px)',
//     boxShadow: '0 15px 25px rgba(0,0,0,0.2)',
//   },
//   accountTitle: {
//     fontSize: 22,
//     fontWeight: '600',
//     marginBottom: 8,
//     color: '#0077FF',
//   },
//   accountInfo: {
//     fontSize: 16,
//     marginBottom: 12,
//   },
//   transactionList: {
//     listStyle: 'none',
//     paddingLeft: 0,
//     maxHeight: 160,
//     overflowY: 'auto',
//     marginBottom: 15,
//   },
//   transactionItem: {
//     padding: '8px 10px',
//     borderBottom: '1px solid #eee',
//     display: 'flex',
//     justifyContent: 'space-between',
//     fontSize: 14,
//     color: '#555',
//   },
//   positiveAmount: { color: '#2ecc71' },
//   negativeAmount: { color: '#e74c3c' },
//   buttonsContainer: {
//     display: 'flex',
//     gap: 12,
//   },
//   button: {
//     flex: 1,
//     padding: '10px 0',
//     borderRadius: 8,
//     border: 'none',
//     fontWeight: '600',
//     fontSize: 15,
//     cursor: 'pointer',
//     transition: 'background-color 0.3s ease',
//   },
//   historyBtn: {
//     backgroundColor: '#0077FF',
//     color: 'white',
//   },
//   transferBtn: {
//     backgroundColor: '#f1f1f1',
//     color: '#0077FF',
//   },
// };

// export default function AccountsPage() {
//   const [hoveredCard, setHoveredCard] = React.useState(null);
//   const navigate = useNavigate();

//   return (
//     <div style={styles.page}>
//       <button
//         style={styles.backButton}
//         onClick={() => navigate(-1)}
//         onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#005fcc')}
//         onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0077FF')}
//       >
//         ← Back
//       </button>

//       <h1>Your Accounts</h1>
//       {mockAccounts.length === 0 ? (
//         <p>No accounts available</p>
//       ) : (
//         mockAccounts.map((account) => (
//           <div
//             key={account.id}
//             style={{
//               ...styles.accountCard,
//               ...(hoveredCard === account.id ? styles.accountCardHover : {}),
//             }}
//             onMouseEnter={() => setHoveredCard(account.id)}
//             onMouseLeave={() => setHoveredCard(null)}
//           >
//             <h2 style={styles.accountTitle}>
//               {account.name} ({account.type})
//             </h2>
//             <p style={styles.accountInfo}>
//               <strong>Balance:</strong> ${account.balance.toFixed(2)}
//             </p>
//             <p style={styles.accountInfo}>
//               <strong>Account Number:</strong> ****{account.accountNumber.slice(-4)}
//             </p>

//             <h3>Recent Transactions</h3>
//             <ul style={styles.transactionList}>
//               {account.transactions.slice(0, 5).map((tx) => (
//                 <li key={tx.id} style={styles.transactionItem}>
//                   <span>{tx.date} - {tx.description}</span>
//                   <span style={tx.amount >= 0 ? styles.positiveAmount : styles.negativeAmount}>
//                     ${tx.amount.toFixed(2)}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//           </div>
//         ))
//       )}
//     </div>
//   );
// }

import React from 'react';

const accountsData = [
  {
    id: 1,
    type: 'Checking Account',
    subtype: 'Checking',
    balance: 2450.75,
    accountNumber: '****7890',
    transactions: [
      { date: '2025-08-24', description: 'Salary', amount: 3000.0 },
      { date: '2025-08-23', description: 'Coffee Shop', amount: -5.25 },
      { date: '2025-08-22', description: 'Gas Station', amount: -60.0 },
      { date: '2025-08-21', description: 'Electric Bill', amount: -120.5 },
    ],
  },
  {
    id: 2,
    type: 'Savings Account',
    subtype: 'Savings',
    balance: 10230.5,
    accountNumber: '****3210',
    transactions: [
      { date: '2025-08-20', description: 'Interest', amount: 25.0 },
      { date: '2025-08-19', description: 'Transfer to Checking', amount: -500.0 },
      { date: '2025-08-18', description: 'Deposit', amount: 1000.0 },
    ],
  },
];

const styles = {
  page: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)',
    minHeight: '100vh',
    padding: '40px 20px',
    color: '#333',
  },
  backButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 600,
    boxShadow: '0 4px 8px rgba(0, 123, 255, 0.3)',
    marginBottom: 20,
  },
  header: {
    fontWeight: 700,
    color: '#222',
    fontSize: 32,
    marginBottom: 20,
  },
  accountCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    padding: 25,
    marginBottom: 30,
    transition: 'transform 0.3s ease',
  },
  accountTitle: {
    color: '#007bff',
    fontSize: 20,
    fontWeight: '600',
    textDecoration: 'none',
    marginBottom: 8,
    display: 'inline-block',
  },
  labelBold: {
    fontWeight: 700,
  },
  transactionsTitle: {
    fontWeight: 700,
    fontSize: 22,
    marginTop: 15,
    borderBottom: '1px solid #ddd',
    paddingBottom: 8,
  },
  transactionsList: {
    maxHeight: 180,
    overflowY: 'auto',
    marginTop: 10,
  },
  transactionItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #f0f0f0',
    fontSize: 14,
    color: '#555',
  },
  amountPositive: {
    fontWeight: 600,
    color: '#28a745',
  },
  amountNegative: {
    fontWeight: 600,
    color: '#dc3545',
  },
};

function AccountsPage() {
  // Simple back button handler for demo purposes
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div style={styles.page}>
      <button style={styles.backButton} onClick={handleBack}>&larr; Back</button>

      <h1 style={styles.header}>Your Accounts</h1>

      {accountsData.map((account) => (
        <div
          key={account.id}
          style={styles.accountCard}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
          }}
        >
          <a href="#" style={styles.accountTitle}>
            {account.type} ({account.subtype})
          </a>
          <div>
            <span style={styles.labelBold}>Balance:</span> ${account.balance.toFixed(2)}
          </div>
          <div>
            <span style={styles.labelBold}>Account Number:</span> {account.accountNumber}
          </div>

          <h2 style={styles.transactionsTitle}>Recent Transactions</h2>
          <ul style={styles.transactionsList}>
            {account.transactions.map((txn, i) => (
              <li key={i} style={styles.transactionItem}>
                <span>{txn.date} - {txn.description}</span>
                <span
                  style={txn.amount >= 0 ? styles.amountPositive : styles.amountNegative}
                >
                  ${txn.amount.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default AccountsPage;
