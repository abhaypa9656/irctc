import React, { useState } from "react";
import styled from "styled-components";

function TrainSearch() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");

  // ---------- SEARCH TRAINS ----------
  const searchTrains = async () => {
    if (!from || !to) {
      alert("Please enter both From and To stations");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/trains/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, date }),
      });

      const data = await response.json();
      console.log("Fetched trains:", data);

      // ✅ Directly set the array (backend already returns an array)
      setTrains(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching trains:", error);
      setTrains([]); // reset on error
    }

    setLoading(false);
  };

  // ---------- BOOK TRAIN ----------
  const bookTrain = async (train) => {
    try {
          console.log(train,"got it");

      const response = await fetch("http://localhost:5000/api/bookings/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          train_no: train._id || train.id || train.train_id,
          train_name: train.name || train.train_name,
          from: train.from,
          to: train.to,
          date,
          departure_time: train.departure_time,
          arrival_time: train.arrival_time,
          userId: localStorage.getItem('email'),
        }),
      });

      const result = await response.json();
      console.log("Booking result:", result);

      if (response.ok) {
        setBookingMessage(`✅ Ticket booked successfully for ${train.name || train.train_name}`);
      } else {
        setBookingMessage(`❌ Booking failed: ${result.message || "Server error"}`);
      }
    } catch (error) {
      console.error("Booking error:", error);
      setBookingMessage("❌ Booking failed. Please try again.");
    }

    // Hide message after 4 seconds
    setTimeout(() => setBookingMessage(""), 4000);
  };

  return (
    <Container>
      <Banner>
        <img
          src="https://img.freepik.com/premium-photo/vintage-train-arriving-train-station-with-two-men-trench-coats-standing-platform_14117-1053863.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Train Banner"
        />
      </Banner>

      <SearchBox>
        <InputGroup>
          <label>From</label>
          <input
            type="text"
            placeholder="Enter departure station"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </InputGroup>

        <InputGroup>
          <label>To</label>
          <input
            type="text"
            placeholder="Enter destination station"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </InputGroup>

        <InputGroup>
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <TomorrowButton
            onClick={() => {
              const tomorrow = new Date();
              tomorrow.setDate(tomorrow.getDate() + 1);
              setDate(tomorrow.toISOString().split("T")[0]);
            }}
          >
            Tomorrow
          </TomorrowButton>
        </InputGroup>

        <SearchButton onClick={searchTrains}>Search Trains</SearchButton>
      </SearchBox>

      {/* ---------- Booking Message ---------- */}
      {bookingMessage && <MessageBox>{bookingMessage}</MessageBox>}

      {/* ---------- Results Box ---------- */}
      <Results>
        {loading ? (
          <p>Loading trains...</p>
        ) : trains.length > 0 ? (
          trains.map((train, index) => (
            <TrainCard key={index}>
              <h3>{train.name || train.train_name}</h3>
              <p>
                {train.from} ➜ {train.to}
              </p>
              <p>
                Departure: {train.departure_time || "N/A"} | Arrival:{" "}
                {train.arrival_time || "N/A"}
              </p>
              <BookButton onClick={() => bookTrain(train)}>Book Ticket</BookButton>
            </TrainCard>
          ))
        ) : (
          <NoResultBox>No trains found. Try searching!</NoResultBox>
        )}
      </Results>
    </Container>
  );
}

export default TrainSearch;

/* ---------- styled-components ---------- */

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
`;

const Banner = styled.div`
  width: 100%;
  img {
    width: 100%;
    height: 400px;
    object-fit: cover;
  }
`;

const SearchBox = styled.div`
  margin-top: -200px;
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  max-width: 800px;
  width: 90%;
  z-index: 2;
  position: relative;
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

  input {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 16px;
    outline: none;

    &:focus {
      border-color: #1976d2;
    }
  }
`;

const TomorrowButton = styled.button`
  margin-top: 8px;
  background: #081870;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

const SearchButton = styled.button`
  flex: 1 1 100%;
  background: #081870;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-size: 18px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

const Results = styled.div`
  margin-top: 40px;
  width: 90%;
  max-width: 800px;
  text-align: center;
`;

const NoResultBox = styled.div`
  background: #fff3cd;
  color: #856404;
  padding: 15px;
  border-radius: 8px;
  font-weight: 500;
`;

const TrainCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 15px;
  text-align: left;

  h3 {
    color: #081870;
  }

  p {
    color: #333;
    margin: 5px 0;
  }
`;

const BookButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  margin-top: 10px;
  transition: 0.3s;

  &:hover {
    background: #218838;
    transform: scale(1.05);
  }
`;

const MessageBox = styled.div`
  background: #eaf5ea;
  color: #155724;
  padding: 10px 15px;
  border-radius: 8px;
  margin-top: 20px;
  font-weight: 500;
`;
