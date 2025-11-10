import CadastrarUser from "../pages/CadastrarUser";
import { BrowserRouter, Routes, Route } from "react-router-dom";


export default function Router(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/cadastrar" element={<CadastrarUser/>}/>
            </Routes>
        </BrowserRouter>
    )
}