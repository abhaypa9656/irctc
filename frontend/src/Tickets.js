import React, { useState, useEffect } from "react";
import styled from "styled-components";
import axios from "axios";

function Tickets({ userId }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch booked tickets from backend
  const fetchTickets = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/bookings/user/${localStorage.getItem("email")}`
      );
      setTickets(response.data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [userId]);

  // Cancel ticket
  const handleCancel = async (pnr) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/cancel/${pnr}`);
      fetchTickets(); // refresh after cancelling
    } catch (error) {
      console.error("Error cancelling ticket:", error);
    }
  };

  // 🧹 Delete ticket
  const handleDelete = async (pnr) => {
    if (!window.confirm("Are you sure you want to delete this ticket?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/bookings/delete/${pnr}`);
      setTickets((prev) => prev.filter((ticket) => ticket.pnr !== pnr));
    } catch (error) {
      console.error("Error deleting ticket:", error);
    }
  };

  if (loading) return <p>Loading your tickets...</p>;

  return (
    <Container>
      <Title>My Booked Tickets</Title>

      {tickets.length === 0 ? (
        <NoDataBox>No tickets found.</NoDataBox>
      ) : (
        <TicketList>
          {tickets.map((ticket) => (
            <TicketCard key={ticket.id}>
              <TicketHeader>
                <TrainName>{ticket.trainName}</TrainName>
                <TrainNumber>{ticket.trainNumber}</TrainNumber>
              </TicketHeader>

              <TicketDetails>
                <span><b>From:</b> {ticket.from}</span>
                <span><b>To:</b> {ticket.to}</span>
                <span><b>Date:</b> {ticket.date}</span>
                <Status status={ticket.status}>{ticket.status}</Status>

                <ButtonGroup>
                  {ticket.status !== "CANCELLED" && (
                    <CancelButton onClick={() => handleCancel(ticket.pnr)}>
                      Cancel
                    </CancelButton>
                  )}
                  <DeleteButton onClick={() => handleDelete(ticket.pnr)}>
                    Delete
                  </DeleteButton>
                </ButtonGroup>
              </TicketDetails>
            </TicketCard>
          ))}
        </TicketList>
      )}
    </Container>
  );
}

export default Tickets;

// ---------- Styled Components ----------

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 60px;
`;

const Title = styled.h2`
  color: #081870;
  margin-bottom: 30px;
`;

const NoDataBox = styled.div`
  background: #f9f9f9;
  padding: 20px 30px;
  border-radius: 10px;
  color: #555;
  font-weight: 500;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`;

const TicketList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 90%;
  max-width: 800px;
`;

const TicketCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

const TicketHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
`;

const TrainName = styled.h3`
  margin: 0;
  color: #1976d2;
`;

const TrainNumber = styled.span`
  font-weight: 500;
  color: #333;
`;

const TicketDetails = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 15px;
  align-items: center;
`;

const Status = styled.span`
  font-weight: 600;
  color: ${(props) => {
    const status = props.status?.toLowerCase();
    if (status === "confirmed") return "#00C853";
    if (status === "pending") return "#ff9800";
    return "red";
  }};
`;


const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

const CancelButton = styled.button`
  background: #ff3d00;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #e63600;
    transform: scale(1.05);
  }
`;

const DeleteButton = styled.button`
  background: #d32f2f;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #b71c1c;
    transform: scale(1.05);
  }
`;
