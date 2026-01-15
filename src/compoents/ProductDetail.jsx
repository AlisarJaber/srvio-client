import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Button, Stack, TextField, Alert } from "@mui/material";
import CallIcon from "@mui/icons-material/Call";
import MessageIcon from "@mui/icons-material/Message";
import { AuthContext } from "../AuthContext";
import "../myCss.css";
import "../myCss2.css";

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [availabilityByDay, setAvailabilityByDay] = useState({});
  const [availabilityAdmin, setAvailabilityAdmin] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const productRes = await axios.get(
          `http://localhost:8000/api/products/${id}`,
          { withCredentials: true }
        );
        setProduct(productRes.data);

        const availRes = await axios.get(
          `http://localhost:8000/api/products/${id}/availability`,
          { withCredentials: true }
        );

        setAvailabilityByDay(availRes.data);

        const flat = [];
        Object.keys(availRes.data).forEach((day) => {
          availRes.data[day].forEach((slot) => {
            flat.push({
              day_of_week: Number(day),
              start_time: slot.start_time,
              end_time: slot.end_time,
              is_active: true,
            });
          });
        });
        setAvailabilityAdmin(flat);
      } catch (err) {
        console.error(err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const formatTime = (t) => t.slice(0, 5);
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    const day = new Date(selectedDate).getDay();

    if (!availabilityByDay[day]) {
      setError("No service available on this day ❌");
      setDate("");
      setTime("");
      return;
    }

    setError("");
    setDate(selectedDate);
    setTime("");
  }
  const getTimeLimits = () => {
    if (!date) return {};

    const day = new Date(date).getDay();
    const slots = availabilityByDay[day];
    if (!slots || slots.length === 0) return {};

    return {
      min: formatTime(slots[0].start_time),
      max: formatTime(slots[slots.length - 1].end_time),
    };
  };

  const handleAppointment = () => {
    setError("");
    setSuccess(false);

    if (!date || !time) {
      setError("Please select both date and time");
      return;
    }

    const day = new Date(date).getDay();
    const slots = availabilityByDay[day];

    if (!slots) {
      setError("This day is not available ")
      return;
    }

    const isValidTime = slots.some(
      (slot) =>
        time >= formatTime(slot.start_time) &&
        time <= formatTime(slot.end_time)
    )

    if (!isValidTime) {
      setError("Selected time is outside working hours ❌");
      return;
    }

    setSuccess(true);
  }
  const handleSaveAvailability = async () => {
    try {
      await axios.post(
        `http://localhost:8000/api/products/${id}/availability`,
        availabilityAdmin,
        { withCredentials: true }
      );
      alert("Availability updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update availability");
    }
  };

  if (loading) return <p>Loading product...</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-image-large"
        />

        <div className="product-info">
          <h1>{product.title}</h1>
          <p className="price">₪ {product.price}</p>

          <p className="provider">
            {product.providername} <br />
            {product.provider_phone}
          </p>

          <div className="description">
            <h3>Description:</h3>
            <p>{product.description || "No description provided."}</p>
          </div>
          <div className="appointment-box">
            <h3>Book an appointment</h3>
            <Stack spacing={2}>
              <TextField
                type="date"
                value={date}
                onChange={handleDateChange}
                fullWidth
              />

              <TextField
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                inputProps={getTimeLimits()}
                fullWidth
                disabled={!date}
              />

              {error && <Alert severity="error">{error}</Alert>}
              {success && (
                <Alert severity="success">Appointment booked ✔</Alert>
              )}

              <Button
                variant="contained"
                color="success"
                onClick={handleAppointment}
              >
                Book appointment
              </Button>
            </Stack>
          </div>
          {user?.role === "admin" && (
            <div className="admin-availability">
              <h3>Edit Availability (Admin)</h3>

              {availabilityAdmin.map((slot, idx) => (
                <Stack direction="row" spacing={1} key={idx}>
                  <TextField
                    type="number"
                    label="Day (0-6)"
                    value={slot.day_of_week}
                    onChange={(e) =>
                      setAvailabilityAdmin((prev) =>
                        prev.map((s, i) =>
                          i === idx
                            ? { ...s, day_of_week: Number(e.target.value) }
                            : s
                        )
                      )
                    }
                  />
                  <TextField
                    type="time"
                    value={formatTime(slot.start_time)}
                    onChange={(e) =>
                      setAvailabilityAdmin((prev) =>
                        prev.map((s, i) =>
                          i === idx ? { ...s, start_time: e.target.value } : s
                        )
                      )
                    }
                  />
                  <TextField
                    type="time"
                    value={formatTime(slot.end_time)}
                    onChange={(e) =>
                      setAvailabilityAdmin((prev) =>
                        prev.map((s, i) =>
                          i === idx ? { ...s, end_time: e.target.value } : s
                        )
                      )
                    }
                  />
                </Stack>
              ))}

              <Button
                variant="outlined"
                onClick={() =>
                  setAvailabilityAdmin((prev) => [
                    ...prev,
                    {
                      day_of_week: 0,
                      start_time: "09:00",
                      end_time: "17:00",
                      is_active: true,
                    },
                  ])
                }
              >
                Add Slot
              </Button>

              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveAvailability}
              >
                Save Availability
              </Button>
            </div>
          )}
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              startIcon={<CallIcon />}
              onClick={() =>
                (window.location.href = `tel:${product.provider_phone}`)
              }
            >
              Call
            </Button>

            <Button
              variant="contained"
              color="secondary"
              startIcon={<MessageIcon />}
              onClick={() =>
                (window.location.href = `sms:${product.provider_phone}`)
              }
            >
              Message
            </Button>
          </Stack>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
