# 🌧️ Will It Rain Tomorrow?

A simple web application built using Node.js, Express, Axios, and EJS that tells the user whether it is likely to rain tomorrow in a given city using real-time weather data.

## 🚀 Features
- Check tomorrow’s rain forecast by city name
- Clear Yes / No result for rain prediction
- Uses OpenWeatherMap public API
- Clean and responsive user interface
- Handles invalid city names and API errors gracefully

## 🛠️ Tech Stack
- Node.js
- Express.js
- Axios
- EJS
- CSS
- OpenWeatherMap API

## 🌐 API Used
OpenWeatherMap – 5 Day / 3 Hour Forecast API  
Endpoint: https://api.openweathermap.org/data/2.5/forecast

## ⚙️ How to Run the Project

1. Clone the repository  
git clone <repository-url>

2. Install dependencies  
npm install

3. Create a `.env` file in the root directory and add:  
OPENWEATHER_API_KEY=your_api_key_here

4. Start the development server  
npm run dev

5. Open your browser and visit:  
http://localhost:3000

## 📌 Project Logic
The OpenWeatherMap API provides weather data in 3-hour intervals.  
The application filters the forecast data for tomorrow’s date and checks if any interval indicates rain.  
If rain is detected, the app displays Yes, otherwise No.

## 👤 Author
Pratham
