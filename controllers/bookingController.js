import Booking from "../models/Booking.js";
import { sendEmail } from "../utils/email.js";

// Create booking
export const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);

    // 1️⃣ Send booking confirmation email
    await sendEmail(
      booking.email,
      "Booking Received",
      `<p>Thank you ${booking.name} for your booking. We will send you a quote soon.</p>`
    );

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: get all bookings
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: update booking (approve/decline + send email)
export const updateBooking = async (req, res) => {
  const { id } = req.params;
  const { status, quote, quoteAccepted, reason } = req.body;

  try {
    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (quote) booking.quote = quote;
    if (quoteAccepted !== undefined) booking.quoteAccepted = quoteAccepted;
    if (status) booking.status = status;

    await booking.save();

    // 2️⃣ Send approval/decline email
    if (status === "approved") {
      await sendEmail(
        booking.email,
        "Booking Approved",
        `<p>Your booking has been approved. Quote: ${booking.quote}</p>`
      );
    } else if (status === "declined") {
      await sendEmail(
        booking.email,
        "Booking Declined",
        `<p>Your booking was declined. Reason: ${reason}</p>`
      );
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Optional: send thank you email
export const sendThankYouEmail = async (req, res) => {
  const { id } = req.params;
  try {
    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    await sendEmail(
      booking.email,
      "Thank You",
      `<p>Thank you for using our services, ${booking.name}!</p>`
    );

    res.json({ message: "Thank you email sent" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};