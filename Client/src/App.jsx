import React from 'react';
import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';

import { SnackbarProvider } from 'notistack';
import Auth from './components/User/Auth';
import LanguageSelection from './components/User/Category/LanguageSelection';
import './App.css';
import Admin_routes from './Routes/Admin_routes';
import Private_routes from './Routes/Private_routes';
import User_routes from './Routes/user_routes';
import Alert from './components/Alert/Alert';
// import Header from './components/Layout/Header';


function App() {
  return (
    <Provider store={store}>
      <SnackbarProvider maxSnack={3}>
        <BrowserRouter>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Alert />
           
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Routes>
                <Route path='/*' element={<User_routes />}></Route>
                <Route element={<Private_routes />}>
                  <Route path='admin/*' element={<Admin_routes />}></Route>
                </Route>
              </Routes>
            </main>
            
          </div>
        </BrowserRouter>
      </SnackbarProvider>
    </Provider>
  );
}

export default App;