import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../AuthContext";
import "../myCss.css";
import "../myCss2.css";

const Signup = () => {
  const navigate = useNavigate();
  const { fetchMe } = useContext(AuthContext)

  const [formData, setFormData] = useState({
    FirstName: "",
    lastname: "",
    address: "",
    age: "",
    gender: "",
    email: "",
    password: "",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.FirstName || !formData.lastname || !formData.email || !formData.password) {
      alert("Please fill all required fields")
      return;
    }

    const dataToSend = {
      ...formData,
      age: Number(formData.age),
      role: "user",
    };

    try {
      await axios.post(
        "http://localhost:8000/api/users/signup",
        dataToSend,
        {
          headers: { apiKey: "12345SECRET" },
          withCredentials: true,
        }
      )
      await fetchMe();

      navigate("/");

      setFormData({
        FirstName: "",
        lastname: "",
        address: "",
        age: "",
        gender: "",
        email: "",
        password: "",
      })

    } catch (err) {
      console.error("Signup error:", err);
      if (err.response?.data?.detail) {
        alert("Signup failed: " + err.response.data.detail)
      } else {
        alert("Signup failed");
      }
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create Account</h2>
        <h3>Welcome!</h3>
        <p className="subtitle">Join Servio and get started</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              name="FirstName"
              value={formData.FirstName}
              placeholder="First name"
              onChange={handleChange}
            />
            <input
              name="lastname"
              value={formData.lastname}
              placeholder="Last name"
              onChange={handleChange}
            />
          </div>

          <input
            name="address"
            value={formData.address}
            placeholder="Address"
            onChange={handleChange}
          />

          <div className="form-row">
            <input
              name="age"
              type="number"
              value={formData.age}
              placeholder="Age"
              onChange={handleChange}
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>

          <input
            name="email"
            type="email"
            value={formData.email}
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            value={formData.password}
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit">Sign up</button>
        </form>
      </div>
    </div>
  )
}

export default Signup;
