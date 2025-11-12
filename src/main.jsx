import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './redux/store.jsx'
import './redux/socket.jsx'
import { AuthProvider } from './auth/AuthProvider.jsx'
import { ToastContainer } from 'react-toastify';  // Import ToastContainer
import 'react-toastify/dist/ReactToastify.css';  

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <AuthProvider >
        <BrowserRouter>
          <App />
          <ToastContainer/>
        </BrowserRouter>
      </AuthProvider>
    </Provider>
)
