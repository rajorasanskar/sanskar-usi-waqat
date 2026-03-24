// Config Template for Firebase (or Supabase)
// TODO: Replace these values with your actual Firebase/Supabase project configuration

const appConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "usiwaqt-ride-app.firebaseapp.com",
    projectId: "usiwaqt-ride-app",
    storageBucket: "usiwaqt-ride-app.appspot.com",
    messagingSenderId: "1234567890",
    appId: "YOUR_APP_ID"
};

// Example Initialization Function
function initializeBackend() {
    console.log("Backend configuration loaded:", appConfig.projectId);
    // Initialize your backend SDK here
    // e.g., firebase.initializeApp(appConfig);
}

// Automatically initialize when file is loaded
initializeBackend();
