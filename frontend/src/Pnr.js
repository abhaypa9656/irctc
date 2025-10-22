import React, { useState } from "react";
import styled from "styled-components";

function PnrSearch() {
  const [pnr, setPnr] = useState("");
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");

  // Handle PNR input
  const updatePnr = (e) => {
    setPnr(e.target.value);
  };

  // Fetch booking details from API
  const checkStatus = async () => {
    if (!pnr) {
      setError("Please enter a PNR number.");
      setBooking(null);
      return;
    }

    try {
      setError("");
      const response = await fetch(`http://localhost:5000/api/bookings/pnr/${pnr}`);
      if (!response.ok) {
        throw new Error("PNR not found or server error");
      }

      const data = await response.json();
      setBooking(data);
    } catch (err) {
      setError(err.message);
      setBooking(null);
    }
  };

  return (
    <Container>
      <Title>PNR Status</Title>

      <SearchBox>
        <Input
          type="text"
          placeholder="Enter PNR Number"
          value={pnr}
          onChange={updatePnr}
        />
        <SearchButton onClick={checkStatus}>Check Status</SearchButton>
      </SearchBox>

      {/* Show error message */}
      {error && <ErrorText>{error}</ErrorText>}

      {/* Show booking details */}
      {booking && (
        <ResultBox>
          <h3>Booking Details</h3>
          <p><b>PNR:</b> {booking.pnr}</p>
          <p><b>Name:</b> {booking.passengers[0]?.name}</p>
          <p><b>Train:</b> {booking.train_no}</p>
          <p><b>Status:</b> {booking.status}</p>
          {/* You can add more fields depending on your API response */}
        </ResultBox>
      )}
    </Container>
  );
}

export default PnrSearch;

// ---------- Styled Components ----------

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 80px;
`;

const Title = styled.h2`
  font-size: 28px;
  color: #081870;
  margin-bottom: 30px;
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  padding: 20px 25px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  max-width: 500px;
  width: 100%;
`;

const Input = styled.input`
  flex: 1;
  padding: 12px;
  font-size: 16px;
  border-radius: 8px;
  border: 1px solid #ccc;
  outline: none;
  &:focus {
    border-color: #1976d2;
  }
`;

const SearchButton = styled.button`
  background: #081870;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;
  &:hover {
    transform: scale(1.05);
  }
`;

const ErrorText = styled.p`
  color: red;
  margin-top: 15px;
`;

const ResultBox = styled.div`
  background: #f8f9ff;
  padding: 20px;
  margin-top: 25px;
  border-radius: 12px;
  width: 80%;
  max-width: 600px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);

  h3 {
    color: #081870;
    margin-bottom: 10px;
  }
  p {
    margin: 5px 0;
    font-size: 16px;
  }
`;
