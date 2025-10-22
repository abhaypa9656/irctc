import React, { useState } from "react";
import styled from "styled-components";

function LocateTrain() {
  const [trainNumber, setTrainNumber] = useState("");
  const [trainData, setTrainData] = useState(null);
  const [error, setError] = useState("");

  // handle typing
  const handleInput = (e) => {
    setTrainNumber(e.target.value);
  };

  // fetch train location
  const locateTrain = async () => {
    if (!trainNumber) {
      setError("Please enter a train number.");
      setTrainData(null);
      return;
    }

    try {
      setError("");
      const response = await fetch(`http://localhost:5000/api/trains/${trainNumber}`);
      if (!response.ok) {
        throw new Error("Train not found or server error");
      }

      const data = await response.json();
      setTrainData(data);
      console.log('trade-data', data)
    } catch (err) {
      setError(err.message);
      setTrainData(null);
    }
  };

  return (
    <Container>
      <Title>Locate Train</Title>

      <SearchBox>
        <InputGroup>
          <label>Train Number</label>
          <Input
            type="text"
            placeholder="Enter Train Number"
            value={trainNumber}
            onChange={handleInput}
            onKeyDown={(e) => e.key === "Enter" && locateTrain()}
          />
        </InputGroup>
        <SearchButton onClick={locateTrain}>Locate Train</SearchButton>
      </SearchBox>

      {error && <ErrorText>{error}</ErrorText>}

      {trainData && (
        <ResultBox>
          <h3>{trainData.name} ({trainData.number})</h3>
          <p><b>Current Station:</b> {trainData.from}</p>
          <p><b>Expected Arrival:</b> {trainData.departure_time}</p>

          {trainData.route && (
            <>
              <h4>Train Route:</h4>
              <ul>
                {trainData.route.map((station, index) => (
                  <li key={index}>
                    {station.name} — {station.time}
                  </li>
                ))}
              </ul>
            </>
          )}
        </ResultBox>
      )}
    </Container>
  );
}

export default LocateTrain;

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
  flex-wrap: wrap;
  gap: 20px;
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  max-width: 600px;
  width: 100%;
  align-items: flex-end;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 150px;

  label {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-bottom: 6px;
  }
`;

const Input = styled.input`
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;
  outline: none;
  &:focus {
    border-color: #081870;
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

  h3, h4 {
    color: #081870;
  }

  ul {
    margin-top: 10px;
    padding-left: 20px;
  }

  li {
    margin-bottom: 5px;
  }
`;
