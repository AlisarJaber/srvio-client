import { useContext, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import "../myCss.css"
import "../myCss2.css"
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});

    if (!email) {
      setErrors(prev => ({ ...prev, email: "Email is required" }));
      return;
    }
    if (!password) {
      setErrors(prev => ({ ...prev, password: "Password is required" }));
      return;
    }

    try {
        const res = await axios.post(
            "http://localhost:8000/api/users/login",
            { email, password },
            {
                headers: {
                  apiKey: "12345SECRET",
                },
                withCredentials: true,
            }
        )
      console.log("Login success:", res.data)
      setUser(res.data)
      navigate("/")

    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        setErrors(prev => ({ ...prev, general: "Wrong email or password" }))
      } else {
        setErrors(prev => ({ ...prev, general: "Server error" }))
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login!</h2>
        <h2>Welcome Back!</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          {errors.email && <p className="error">{errors.email}</p>}
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          {errors.password && <p className="error">{errors.password}</p>}
          <button type="submit">Login</button>
        </form>
        {errors.general && <p className="error">{errors.general}</p>}
        <p>Don't have an account? <Link to="/users/signup" className="link">Sign up</Link> </p>
      </div>
    </div>
  )
}

export default Login






