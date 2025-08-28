
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BsArrowLeft, BsPerson, BsCashStack, BsCardList } from "react-icons/bs";

const Transfer = () => {
  const navigate = useNavigate();
  const [recipientAccount, setRecipientAccount] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [transfers, setTransfers] = useState([
    { date: "28 Aug", recipient: "Rahul Sharma", amount: "₹2500", status: "Completed" },
    { date: "27 Aug", recipient: "Anita Kumar", amount: "₹5000", status: "Completed" },
  ]);

  const handleTransfer = (e) => {
    e.preventDefault();
    if (!recipientAccount || !recipientName || !amount) {
      alert("Please fill in all required fields!");
      return;
    }

    const newTransfer = {
      date: new Date().toLocaleDateString("en-GB"),
      recipient: recipientName,
      amount: `₹${amount}`,
      status: "Completed",
    };

    setTransfers([newTransfer, ...transfers]);
    setRecipientAccount("");
    setRecipientName("");
    setAmount("");
    setNote("");

    alert("Transfer Successful!");
  };

  return (
    <div style={{ marginLeft: '220px', padding: '20px' }}>
      {/* Header */}
      <div className="d-flex align-items-center mb-4">
        <button
          className="btn btn-outline-secondary me-3 d-flex align-items-center gap-2"
          onClick={() => navigate("/dashboard")}
        >
          <BsArrowLeft /> Back
        </button>
        <h2 className="text-primary">Fund Transfer</h2>
      </div>

      <div className="row">
        {/* Transfer Form Card */}
        <div className="col-lg-5 mb-4">
          <div className="card shadow-lg rounded-4 p-4 border-0">
            <h5 className="mb-3 text-secondary d-flex align-items-center gap-2">
              <BsPerson /> Recipient Details
            </h5>
            <form onSubmit={handleTransfer}>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Recipient Account Number"
                  value={recipientAccount}
                  onChange={(e) => setRecipientAccount(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Recipient Name"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="number"
                  className="form-control form-control-lg"
                  placeholder="Amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  min="1"
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Note (Optional)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="btn btn-gradient w-100 py-2 text-white"
                style={{
                  background: "linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)",
                  fontWeight: "bold",
                }}
              >
                <BsCashStack className="me-2" /> Transfer Now
              </button>
            </form>
          </div>
        </div>

        {/* Recent Transfers Card */}
        <div className="col-lg-7 mb-4">
          <div className="card shadow-lg rounded-4 p-3 border-0">
            <h5 className="mb-3 text-secondary d-flex align-items-center gap-2">
              <BsCardList /> Recent Transfers
            </h5>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Date</th>
                    <th>Recipient</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transfers.slice(0, 5).map((t, idx) => (
                    <tr key={idx} className="align-middle">
                      <td>{t.date}</td>
                      <td>{t.recipient}</td>
                      <td>{t.amount}</td>
                      <td>
                        <span
                          className={`badge ${
                            t.status === "Completed" ? "bg-success" : "bg-warning text-dark"
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transfer;
