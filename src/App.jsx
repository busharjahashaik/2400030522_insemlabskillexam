import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => password.length >= 6;

const isEmailValid = validateEmail(email);
  const isPasswordValid = validatePassword(password);
  const isFormValid = isEmailValid && isPasswordValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      alert(`Form submitted!\nEmail: ${email}\nPassword: ${password}`);
      setEmail("");
      setPassword("");
      setTouched({ email: false, password: false });
    }
  };

  return (
    <div className="container">
      <h2>React Form Validation</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched({ ...touched, email: true })}
          />
          {touched.email && !isEmailValid && (
            <span className="error">Please enter a valid email.</span>
          )}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched({ ...touched, password: true })}
          />
          {touched.password && !isPasswordValid && (
            <span className="error">Password must be at least 6 characters.</span>
          )}
        </div>

        <button type="submit" disabled={!isFormValid} className={isFormValid ? "btn" : "btn-disabled"}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
