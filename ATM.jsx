import React, { useState } from "react";
import "./ATM.css";

export default function ATM() {
  const [cardInserted, setCardInserted] = useState(false);
  const [pinEntered, setPinEntered] = useState(false);
  const [balance, setBalance] = useState(5000);
  const correctPIN = "1234";
  const [screen, setScreen] = useState("welcome");

  const insertCard = () => {
    setCardInserted(true);
    setScreen("pin");
  };

  const enterPIN = () => {
    const enteredPIN = prompt("Enter your PIN:");
    if (enteredPIN === correctPIN) {
      setPinEntered(true);
      setScreen("menu");
    } else {
      alert("Incorrect PIN. Try again.");
      setScreen("pin");
    }
  };

  const checkBalance = () => setScreen("balance");

  const withdraw = () => {
    const amount = parseFloat(prompt("Enter amount to withdraw:"));
    if (isNaN(amount) || amount <= 0) alert("Invalid amount.");
    else if (amount > balance) alert("Insufficient balance.");
    else {
      setBalance(balance - amount);
      alert(`Withdrawal successful. New balance: ₹${balance - amount}`);
    }
    setScreen("menu");
  };

  const deposit = () => {
    const amount = parseFloat(prompt("Enter amount to deposit:"));
    if (isNaN(amount) || amount <= 0) alert("Invalid amount.");
    else {
      setBalance(balance + amount);
      alert(`Deposit successful. New balance: ₹${balance + amount}`);
    }
    setScreen("menu");
  };

  const ejectCard = () => {
    setCardInserted(false);
    setPinEntered(false);
    setScreen("eject");
  };

  return (
    <div className="atm">
      <div className="screen">
        {screen === "welcome" && (
          <>
            <p>Welcome to ATM Simulation</p>
            <p>Please insert your card to begin.</p>
          </>
        )}
        {screen === "pin" && (
          <>
            <p>Card inserted successfully!</p>
            <p>Please enter your PIN.</p>
          </>
        )}
        {screen === "menu" && <p>Select a transaction:</p>}
        {screen === "balance" && <p>Your balance is ₹{balance}</p>}
        {screen === "eject" && (
          <>
            <p>Card ejected.</p>
            <p>Thank you for using our ATM.</p>
          </>
        )}
      </div>

      <div className="buttons">
        {screen === "welcome" && <button onClick={insertCard}>Insert Card</button>}
        {screen === "pin" && (
          <>
            <button onClick={enterPIN}>Enter PIN</button>
            <button onClick={() => setScreen("welcome")}>Cancel</button>
          </>
        )}
        {screen === "menu" && (
          <>
            <button onClick={checkBalance}>Check Balance</button>
            <button onClick={withdraw}>Withdraw</button>
            <button onClick={deposit}>Deposit</button>
            <button onClick={ejectCard}>Eject Card</button>
          </>
        )}
        {screen === "balance" && <button onClick={() => setScreen("menu")}>Back</button>}
        {screen === "eject" && <button onClick={() => setScreen("welcome")}>Restart</button>}
      </div>

      <div className="footer">© 2025 ATM Simulation Project</div>
    </div>
  );
}
