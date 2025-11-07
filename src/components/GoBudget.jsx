import React, { useState } from "react";
import GoaHotelImage from "../assets/GoaHotel.jpg";
import KeralaHotelImage from "../assets/KeralaHotel.jpg";
import LadakhHotelImage from "../assets/LadakhHotel.jpg";
import LadakhFoodImage from "../assets/LadakhFood.jpg";
import GoaFoodImage from "../assets/GoaFood.jpg";
import KeralaFoodImage from "../assets/KeralaFood.jpg";
import ManaliFoodImage from "../assets/ManaliFood.jpg";

const estimatedExpenses = {
  "Goa": {
    expense: "₹20,000 - ₹30,000 per person",
    hotelImage: GoaHotelImage,
    hotelDetails: "Luxury hotels and beach resorts with great views.",
    food: "₹3,000 - ₹6,000 for a 3-day stay",
    foodImage: GoaFoodImage,
    hotelprice:"₹4000 - ₹8000 for 3 days",
  },
  "Manali": {
    expense: "₹10,000 - ₹25,000 per person",
    hotelImage: "https://via.placeholder.com/400x250?text=Manali+Hotel",
    hotelDetails: "Mountain resorts with cozy stays and scenic views.",
    food: "₹2,000 - ₹5,000 for a 3-day stay",
    foodImage: ManaliFoodImage,
  },
  "Kerala": {
    expense: "₹20,000 - ₹40,000 per person",
    hotelImage: KeralaHotelImage,
    hotelDetails: "Beach resorts, backwater stays, and nature resorts.",
    food: "₹3,500 - ₹7,000 for a 3-day stay",
    foodImage: KeralaFoodImage,
  },
  "Leh Ladakh": {
    expense: "₹25,000 - ₹50,000 per person",
    hotelImage: LadakhHotelImage,
    hotelDetails: "Unique stays amidst the Himalayan landscapes.",
    food: "₹4,000 - ₹7,000 for a 3-day stay",
    foodImage: LadakhFoodImage,
  },
};

function GoBudget() {
  const [place, setPlace] = useState("");
  const [expense, setExpense] = useState({});
  const [errorMessage, setErrorMessage] = useState("");

  const handleSearch = () => {
    const expenseEstimate = estimatedExpenses[place];
    if (expenseEstimate) {
      setExpense(expenseEstimate);
      setErrorMessage("");
    } else {
      setErrorMessage("No data available for this place.");
      setExpense({});
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>GoBudget - Estimate Your Travel Expenses</h1>
      <input
        type="text"
        placeholder="Enter Place Name (e.g., Goa)"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          marginRight: "10px",
        }}
      />
      <button
        onClick={handleSearch}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {errorMessage && (
        <div style={{ marginTop: "20px", color: "red" }}>
          <strong>{errorMessage}</strong>
        </div>
      )}

      {expense.expense && (
        <div style={{ marginTop: "30px", textAlign: "left", width: "100%", maxWidth: "800px", margin: "30px auto 0" }}>
          <h2>Estimated Expense for {place}</h2>
          <div style={{ marginBottom: "20px" }}>
            <strong>Estimated Total Cost:</strong> {expense.expense}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Hotel Section */}
            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px" }}>
              <img
                src={expense.hotelImage}
                alt={`${place} hotel`}
                style={{ width: "200px", height: "150px", borderRadius: "10px", marginRight: "20px" }}
              />
              <div>
                <strong>Hotel Details:</strong>
                <p>{expense.hotelDetails}</p>
                <p><strong>Expected Hotel Price:</strong> {expense.expense.split(' ')[0]} - {expense.expense.split(' ')[2]}</p>
              </div>
            </div>

            {/* Food Section */}
            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px" }}>
              <img
                src={expense.foodImage}
                alt={`${place} food`}
                style={{ width: "200px", height: "150px", borderRadius: "10px", marginRight: "20px" }}
              />
              <div>
                <strong>Food Cost:</strong> {expense.food}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GoBudget;