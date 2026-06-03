
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Router from './routes';
import 'bootstrap/dist/css/bootstrap.min.css'
import { Provider } from 'react-redux';
import store from './redux/Store';
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";



function App() {
  return (
    <Provider store={store}>
    <div className="App">
    <Router/>
    </div>
    </Provider>
  );
}

export default App;
