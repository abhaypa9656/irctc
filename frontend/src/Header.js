import React from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";

function Header({ isloggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    alert("Logged out successfully!");
    setIsLoggedIn(false); // Update state
    navigate("/login");
  };

  // ✅ When logo clicked
  const handleLogoClick = (e) => {
    e.preventDefault();
    if (isloggedIn) {
      handleLogout(); // logout when logo clicked
    } else {
      navigate("/"); // go home if not logged in
    }
  };

  // ✅ Get email from localStorage and trim it before '@'
  const email = localStorage.getItem("email");
  const username = email ? email.split("@")[0] : "";

  return (
    <Container>
      <HeaderLogo onClick={handleLogoClick}>
        <img
          src="https://www.bluetraincollegeprep.com/images/20220726133004390.png"
          alt="Train Logo"
        />
      </HeaderLogo>

      <HeaderNavItems>
        <HeaderOption>
          <li><StyledLink to="/">TRAIN BOOKING</StyledLink></li>
          <li><StyledLink to="/pnr">PNR STATUS</StyledLink></li>
          <li><StyledLink to="/locate">LOCATE TRAIN</StyledLink></li>
          <li><StyledLink to="/tickets">TICKETS</StyledLink></li>
        </HeaderOption>

        {/* Show username if logged in */}
        {isloggedIn ? (
          <WelcomeText title="Logged in as">{username}</WelcomeText>
        ) : (
          <Link to="/login">
            <LoginButton>
              <PersonIcon />
              <span>Login</span>
            </LoginButton>
          </Link>
        )}
      </HeaderNavItems>
    </Container>
  );
}

export default Header;

// ✅ Styled Components
const Container = styled.div`
  margin-top: 15px;
  margin-left: auto;
  margin-right: auto;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const HeaderLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  cursor: pointer; /* logo is clickable */

  img {
    height: 63px;
    width: 250px;
    object-fit: contain;
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.05);
    }
  }
`;

const HeaderNavItems = styled.div`
  display: flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
`;

const HeaderOption = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  justify-content: center;
  width: 100%;

  li {
    flex: 1 1 auto;
    min-width: 80px;
    text-align: center;
  }
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: black;
  font-weight: 500;
  font-size: 17px;
  transition: all 0.3s ease;

  &:hover {
    color: #081870;
    transform: scale(1.1);
    font-weight: 600;
    font-size: 15px;
  }
`;

const LoginButton = styled.button`
  margin-right: 10px;
  width: 130px;
  display: flex;
  align-items: center;
  gap: 5px;
  background-color: #081870;
  color: white;
  border: none;
  border-radius: 50px;
  padding: 8px 20px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: 0.3s ease;

  &:hover {
    background-color: #0a2196;
    transform: scale(1.05);
  }

  span {
    font-size: 14px;
  }
`;

const WelcomeText = styled.span`
  font-weight: 600;
  color: #081870;
  margin-right: 20px;
`;
