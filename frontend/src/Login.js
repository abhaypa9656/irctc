import React, { useState } from "react";
import styled from "styled-components";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";



function LoginPage({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password!");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      console.log("Login Response:", response?.data);

      if (response.data.token) {
        // Save token and user info
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("email", email);

        alert("Login Successful!");
        setIsLoggedIn(true);
        navigate("/"); // redirect to Train search or dashboard
      } else {
        alert("Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert(
        error.response?.data?.message || "Login failed! Please check credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <LoginBox>
        <Logo>
          <img
            src="https://www.bluetraincollegeprep.com/images/20220726133004390.png"
            alt="Train Logo"
          />
        </Logo>
        <Title>Login to Your Account</Title>

        <Form onSubmit={handleLogin}>
          <InputGroup>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </InputGroup>

          <InputGroup>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </InputGroup>

          <LoginButton type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </LoginButton>
        </Form>

        {/* ✅ Register link */}
        <RegisterText>
          Don't have an account? <StyledLink to="/register">Register here</StyledLink>
        </RegisterText>
      </LoginBox>
    </Container>
  );
}

export default LoginPage;

// ---------- Styled Components ----------

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f0f2f5;
`;

const LoginBox = styled.div`
  background: white;
  padding: 40px 30px;
  border-radius: 15px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 400px;
  text-align: center;
`;

const Logo = styled.div`
  margin-bottom: 20px;
  img {
    height: 60px;
    width: auto;
    object-fit: contain;
  }
`;

const Title = styled.h2`
  margin-bottom: 30px;
  color: #081870;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;

  label {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 5px;
    color: #333;
  }

  input {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 15px;
    outline: none;

    &:focus {
      border-color: #1976d2;
    }
  }
`;

const LoginButton = styled.button`
  background: #081870;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #135ba1;
    transform: scale(1.05);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const RegisterText = styled.div`
  margin-top: 15px;
  font-size: 14px;
  color: #555;
`;

const StyledLink = styled(Link)`
  color: #081870;
  font-weight: 600;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;
