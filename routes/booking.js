import express from "express";
import Booking from "../models/Booking.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// USER: Create booking
router.post('/', async (req, res) => {
  try {
    const data = req.body;

    // Optional: Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'state', 'address', 'service', 'date', 'time'];
    for (const field of requiredFields) {
      if (!data[field]) return res.status(400).json({ error: `${field} is required` });
    }

    const booking = new Booking({
      ...data,
      squareFootage: data.squareFootage || undefined,
      bedrooms: data.bedrooms || undefined,
      bathrooms: data.bathrooms || undefined,
      kitchens: data.kitchens || undefined,
      livingAreas: data.livingAreas || undefined,
      floors: data.floors || undefined,
      status: 'processing',
    });

    await booking.save();
    res.status(201).json({ message: 'Booking created', booking });
  } catch (err) {
    console.error('Booking creation error:', err);
    res.status(500).json({ error: 'Server error creating booking' });
  }
});

// Get bookings with pagination + filtering
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;

    const query = {};

    if (status) {
      query.status = status;
    }

    const total = await Booking.countDocuments(query);

    const bookings = await Booking.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      bookings,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalBookings: total,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// ADMIN: Get single booking
router.get("/:id", protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN: Update booking (full)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Booking not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN: Delete booking
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

export default router;