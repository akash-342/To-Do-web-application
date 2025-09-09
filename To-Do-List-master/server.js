const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const cors = require('cors');
app.use(cors());


// Connect to MongoDB
mongoose.connect('mongodb+srv://Akash:359464akm@todo-list.v4x1gke.mongodb.net/?retryWrites=true&w=majority&appName=todo-list', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('MongoDB connection error:', err));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
const User = require('./models/User'); // Import the User model

// Signup route
app.post('/signup', async (req, res) => {
  try {
    const { name, mobile, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { mobile }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email or mobile already exists.' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      name,
      mobile,
      email,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: 'User created successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Login route
// Login route
app.post('/login', async (req, res) => {
  try {
    const { emailOrMobile, password } = req.body;

    const user = await User.findOne({
      $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }]
    });

    if (!user) {
      return res.status(400).json({ message: 'User not found.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password.' });
    }

    // Send user's name along with a success message
    res.status(200).json({ message: 'Login successful', name: user.name });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Booking route
// Import your Booking model
// const Booking = require('./models/Booking'); // Adjust the path as necessary

// // Booking route
// app.post('/book', async (req, res) => {
//     try {
//         const { name, mobile, pickupLocation, dropLocation } = req.body;

//         // Create a new booking instance
//         const newBooking = new Booking({
//             name,
//             mobile,
//             pickupLocation,
//             dropLocation
//         });

//         // Save the booking to the database
//         await newBooking.save();

//         res.status(200).json({ message: 'Booking successful!' });
//     } catch (error) {
//         res.status(500).json({ message: 'Server error', error });
//     }
// });
