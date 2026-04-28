import React from 'react';
import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './Redux/store';
import { SnackbarProvider } from 'notistack';
import Auth from './components/Auth';
import LanguageSelection from './components/LanguageSelection';
import './App.css';
import Admin_routes from './Routes/Admin_routes';
import Private_routes from './Routes/Private_routes';
import User_routes from './Routes/user_routes';
import Alert from './components/Alert/Alert';
// import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Header from './components/Header/Header';

function App() {
  return (
    <Provider store={store}>
      <SnackbarProvider maxSnack={3}>
        <BrowserRouter>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Alert />
            <Header />
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Routes>
                <Route path='/*' element={<User_routes />}></Route>
                <Route element={<Private_routes />}>
                  <Route path='admin/*' element={<Admin_routes />}></Route>
                </Route>
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </SnackbarProvider>
    </Provider>
  );
}

export default App;