# 🍃 OpenLeaf

This is an AI-powered returns management platform, made for Hack The Tank 3.0, designed to streamline the return process for both customers and retailers. By leveraging Google's Gemini API, it automates defect verification, reduces fraudulent claims, and provides a seamless customer experience.

## ✨ Key Features

- **🤖 AI-Powered Verification:** Automatically analyze product images to detect authentic defects and filter out AI-generated or fraudulent photos.
- **📱 Smart Return Flow:** A guided, responsive customer interface for initiating returns, uploading proof, and receiving instant status updates.
- **📊 Retailer Dashboard:** Comprehensive analytics overview for merchants, including return rates, revenue saved through exchanges, and flags for suspicious activity.
- **📧 Multi-Channel Notifications:** Keep customers informed with automated Email Verification (Nodemailer) and SMS (Twilio) notifications.
- **📦 Order Integration:** Seamlessly fetch and verify order details to ensure accurate return processing.

## 🛠️ Technology Stack

- **Frontend:** React, Vite, Vanilla CSS
- **Backend:** Node.js, Express
- **AI/ML:** Google Gemini 2.5 Flash (via `@google/generative-ai`)
- **Database:** MongoDB
- **Communications:** Twilio (SMS), Nodemailer (Email)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas
- Google Gemini API Key
- Twilio Account & SMS-enabled number

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the root directory and add the following:
   ```env
   PORT=4000
   MONGO_URI=mongodb://localhost:27017/openleaf
   GEMINI_API_KEY=your_gemini_api_key
   
   # Twilio Configuration
   TWILIO_ACCOUNT_SID=your_sid
   TWILIO_AUTH_TOKEN=your_token
   TWILIO_PHONE_NUMBER=your_twilio_purchased_number
   
   ```

### Running the Application

To start both the frontend and backend:

1. **Start the Backend Server:**
   ```bash
   npm run server
   ```

2. **Start the Frontend Dev Server:**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173/` and the API at `http://localhost:4000/`.

Deployed version of the system will be available soon.

## � Project Structure

### Backend (`/server`)
- **`models/`**: Mongoose schemas for `Order`, `Product`, and `Return` entities.
- **`routes/`**: API endpoints handling AI verification requests, Email OTP generation, and returns management.
- **`server.js`**: Core Express server configuration and MongoDB connection entry point.

### Frontend (`/src`)
- **`components/return/`**: The multi-step customer return flow (verification, photo upload, and final resolution).
- **`components/dashboard/`**: Retailer-facing UI for tracking return metrics and managing flagged requests.
- **`components/landing/`**: Modern landing page components for the OpenLeaf platform.
- **`App.jsx`**: Main application router and layout wrapper.

### Others
- **`uploads/`**: Local storage for user-uploaded product images awaiting AI analysis.
- **`public/`**: Static assets, brand logos, and public-facing icons.

## �📈 Dashboard Overview

The retailer dashboard provides insights into:
- **Total Returns & Resolution Rates**
- **Auto-Approval vs. Manual Flagging**
- **Revenue Saved** (Returns converted to exchanges/store credit)
- **Active Return Requests History**
