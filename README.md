# Monitoring Site 

A lightweight, intentional "bug factory" designed to help you test and calibrate your **Real User Monitoring (RUM)** tools. This application allows you to trigger various signals—from JavaScript errors to performance bottlenecks—to verify that your monitoring dashboards are capturing data accurately.

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher recommended)

### Installation
1. Clone this repository (or download the source).
2. Install dependencies (Express is required):
   ```bash
   npm install
   ```

## 📁 Project Structure
- `server.js`: Node.js Express server with simulated API endpoints.
- `public/index.html`: The interactive dashboard UI.
- `public/script.js`: Client-side logic for triggering errors and performance issues.
- `public/style.css`: Modern, dark-themed styling.

### Running the Server
Start the local development server:
```bash
# Install dependencies
npm install

# Run the server
node server.js
```
The application will be available at `http://localhost:3000`.

## 🛠 Features

This playground provides interactive buttons to trigger specific events:

### ⚠️ JavaScript Errors
- **Global Throw**: Basic `Error` object thrown globally.
- **Reference Error**: Accessing a non-existent variable.
- **Type Error**: Attempting to call a method on `null`.
- **Unhandled Rejection**: A rejected promise without a `.catch()`.
- **Async Fail**: An error thrown inside an async function.

### 🌐 Network & APIs
- **Successful Fetch**: Standard 200 OK API call.
- **Slow APIs**: Simulated delays of 5s and 10s to test latency monitoring.
- **Error Codes**: Simulated 404 and 500 status codes.
- **Flaky API**: A 50/50 chance of success or failure.
- **CORS Error(Cross-Origin Resource Sharing)**: Attempting to fetch from a domain without permissive CORS headers.

### 📈 Performance & Memory
- **Long Tasks**: Blocks the main thread for 3 seconds to trigger "Long Task" signals.
- **Layout Thrashing**: Forces multiple style recalculations and reflows.
- **Memory Leak**: Periodically pushes large arrays into global storage.
- **Large List Rendering**: Renders 10,000 items to test DOM complexity and jank.

### 🐚 Console & Custom Events
- **Console Methods**: Trigger `log`, `warn`, `error`, and `info` messages.
- **Log Storm**: Fires 100 console logs in a burst.
- **Custom Flows**: Log dummy events like "Add to Cart" or "Checkout Started".
