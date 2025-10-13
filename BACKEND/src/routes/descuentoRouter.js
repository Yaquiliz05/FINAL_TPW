import { Router } from 'express'

const descuentosRouter = Router()

descuentosRouter.get('/', (req, res) => {
  const search = req.query.search
  if (search) {
    return res.json(`Buscando descuento con '${search}'`)
  }
  return res.json('Listando todos los descuentos...')
})

descuentosRouter.post('/', (req, res) => {
  const { code, description, type, total } = req.body
  return res.json(
    `Registrando descuento con los datos: ${code}, ${description}, ${type}, ${total}`
  )
})

descuentosRouter.put('/:idDiscount', (req, res) => {
  const idDiscount = req.params.idDiscount
  const { code, description, type, total } = req.body

  return res.json(
    `Editando descuento con id: ${idDiscount}, con los datos: ${code}, ${description}, ${type}, ${total}`
  )
})


descuentosRouter.delete('/:idDiscount', (req, res) => {
  const idDiscount = req.params.idDiscount
  return res.json(`Eliminando descuento con id: ${idDiscount}`)
})


descuentosRouter.get('/:idDiscount', (req, res) => {
  const idDiscount = req.params.idDiscount
  return res.json(`Viendo detalles del descuento con id ${idDiscount}`)
})

export { descuentosRouter }
