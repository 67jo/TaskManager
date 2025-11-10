import { pool } from "../config/db.js"
import jwt from 'jsonwebtoken'


class SessionControler{
    async store(req, res){
        const { email, senha } = req.body

        if(!email || !senha){
            res.status(400).json({msg:"Nao pode haver campos vazios"})
            return
        }
        const [rows] = await pool.query("SELECT * FROM user")
        const filt = rows.filter(item=>item.email === email)
        console.log(senha)
        if(String(filt[0].email) !== String(email) || String(filt[0].senha) !== String(senha)){
            res.status(401).json("Erro ao iniciar sessao!!!")
            return
        }
        const { id, nome } = filt[0]
        res.json({user:{id, nome, email},
        token: jwt.sign({id:id},"Ds5678sD@",{
            expiresIn: '7d'
        })})
        

    }
}

export default new SessionControler()