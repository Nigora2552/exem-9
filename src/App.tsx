import './App.css'
import NavBar from "./components/NavBar/NavBar/NavBar.tsx";
import {Route, Routes} from "react-router-dom";
import Home from "./containers/Home/Home.tsx";
import Categories from "./containers/Categories/Categories.tsx";
import Add from "./containers/Add/Add.tsx";

const App = () => (
    <>
        <NavBar/>
        <Routes>
            <Route path='/' element={(<Home/>)}/>
            <Route path='/home' element={(<Home/>)}/>
            <Route path='/categories' element={(<Categories/>)}/>
            <Route path='/add' element={(<Add/>)}/>
        </Routes>
    </>
);

export default App
