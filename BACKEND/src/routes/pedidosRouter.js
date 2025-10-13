import { Router } from 'express'

const pedidosRouter = Router()


pedidosRouter.get('/', (req, res) => {
   const search = req.query.search
   if (search) {
      return res.json(`Buscando pedido con '${search}'`)
   }
   return res.json('Listando todos los pedidos...')
})


pedidosRouter.post('/', (req, res) => {
   const { paymentStatus, orderDate, deliveryDate, destination, total, deliveryStatus, notes} = req.body
   return res.json(`Registrando pedido con los datos: ${paymentStatus}, ${orderDate}, ${deliveryDate}, ${destination}, ${total}, ${deliveryStatus}, ${notes}`)
})

pedidosRouter.put('/:idPedido', (req, res) => {
   const idPedido = req.params.idPedido
   const { paymentStatus, orderDate, deliveryDate, destination, total, deliveryStatus, notes } = req.body

   return res.json(`Editando el pedido de id: ${idPedido}, con los datos: ${paymentStatus}, ${orderDate}, ${deliveryDate}, ${destination}, ${total}, ${deliveryStatus}, ${notes}`)
})

pedidosRouter.delete('/:idPedido', (req, res) => {
   const idPedido = req.params.idPedido
   return res.json(`Eliminando el pedido de id: ${idPedido}`)
})

pedidosRouter.get('/:idPedido', (req, res) => {
   const idPedido = req.params.idPedido
   return res.json(`Viendo detalles del pedido de id ${idPedido}`)
})

export { pedidosRouter }
