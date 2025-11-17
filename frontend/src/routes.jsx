import { BrowserRouter, Routes, Route } from 'react-router'
import App from './App'



export default function Navegação(){
    return (
        <BrowserRouter>
        <Routes>
            <Route path='/' element={<App/>} />
        </Routes>
        </BrowserRouter>
    )
}