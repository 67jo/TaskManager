import { Router } from "express";
import UserControler from "../controlers/UserControler.js";
import SessionControler from "../controlers/SessionControler.js";

const route = Router()

route.post("/api/cadastrar", UserControler.store)
route.post("/api/session", SessionControler.store)

export default route