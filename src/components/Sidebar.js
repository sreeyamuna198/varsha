import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BsWallet, BsGraphUp, BsPiggyBank, BsGraphDown, BsCreditCard, BsShield, BsBell } from 'react-icons/bs';
import { BiTransfer } from 'react-icons/bi';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', icon: <BsGraphUp />, path: '/dashboard' },
    { label: 'Accounts', icon: <BsWallet />, path: '/accountsPage' },
    { label: 'Transactions', icon: <BiTransfer />, path: '/transactions' },
    { label: 'Budget', icon: <BsGraphDown />, path: '/budgetPage' },
    { label: 'Savings', icon: <BsPiggyBank />, path: '/savingsPage' },
    { label: 'Cards', icon: <BsCreditCard />, path: '/cardsPage' },
    { label: 'Security', icon: <BsShield />, path: '/settingsPage' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        width: 280,
        background: 'linear-gradient(180deg, #475df4 0%, #3a47f8 100%)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        padding: 20,
        boxSizing: 'border-box',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflowY: 'auto',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 'bold',
          marginBottom: 30,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          cursor: 'pointer',
        }}
        onClick={() => navigate('/dashboard')}
      >
        <BsWallet />
        BankApp
      </div>

      <nav style={{ flex: 1 }}>
        {menuItems.map(({ icon, label, path }) => (
          <div
            key={label}
            onClick={() => navigate(path)}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px 15px',
              borderRadius: 8,
              cursor: 'pointer',
              marginBottom: 10,
              backgroundColor: location.pathname === path ? 'rgba(255, 255, 255, 0.25)' : 'transparent',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)')}
            onMouseLeave={e =>
              (e.currentTarget.style.backgroundColor =
                location.pathname === path ? 'rgba(255, 255, 255, 0.25)' : 'transparent')
            }
          >
            <div style={{ fontSize: 20, marginRight: 12 }}>{icon}</div>
            <span style={{ fontSize: 16 }}>{label}</span>
          </div>
        ))}
      </nav>

      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          borderRadius: 12,
          padding: 15,
          textAlign: 'center',
        }}
      >
        <BsBell style={{ fontSize: 24, marginBottom: 10 }} />
        <div style={{ fontWeight: 'bold', marginBottom: 5 }}>Support Center</div>
        <div style={{ fontSize: 12, marginBottom: 10 }}>Get 24/7 help from our support team</div>
        <button
          style={{
            backgroundColor: '#2b40f9',
            border: 'none',
            borderRadius: 8,
            padding: '10px 15px',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
