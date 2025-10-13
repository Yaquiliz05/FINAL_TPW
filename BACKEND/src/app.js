import express from 'express'
import { globalMiddlewares } from './middlewares/globalMiddlewares.js'
import { dotenvConfig } from './config/dotenvConfig.js'
import { vendedoresRouter } from './routes/VendedoresRouter.js'
import { usersRouter } from './routes/clientesRouter.js'
import { authRouter } from './routes/authRouter.js'
import { motosRouter } from './routes/motosRouter.js'
import { pedidosRouter } from './routes/pedidosRouter.js'
import { descuentosRouter } from './routes/descuentoRouter.js'
import { administradoresRouter } from './routes/administradoresRouter.js'


const server = express()

//configs
dotenvConfig()

//middlewares
globalMiddlewares(server)

//routes
server.use ('/administradores', administradoresRouter)
server.use ('/vendedores', vendedoresRouter)
server.use ('/user', usersRouter)
server.use ('/', authRouter)
server.use ('/motos', motosRouter)
server.use ('/pedidos', pedidosRouter)
server.use ('/descuentos', descuentosRouter)

//Rutas

server.get('/', (req, res) =>{
    return res.json('HOLA MUNDO...')
})

//Server on listen
const port = process.env.API_PORT || 3000
const domain = process.env.API_DOMAIN || 'localhost'
const protocol = process.env.API_PROTOCOL || 'http'

server.listen(3000, () =>{
    console.log(`Servidor ejecutandose en: ${protocol}://${domain}:${port}`)
})