import { Router } from 'express'

const motosRouter = Router()

motosRouter.get('/', (req, res) => {
   const search = req.query.search
   if (search) {
      return res.json(`Buscando moto con '${search}' `)
   }
   return res.json('Listando todas las motos...')
})

motosRouter.post('/', (req, res) => {
   const { purpose, brand, model, modelImg, description, pricePEN, priceUSD, tankCapacity, displacement, engineStrokes, engineCylindres, engineValves, engineHP, engineRPM, torqueNm, torqueRPM, engineImg, engineDescription, transmissionSpeeds, designImg, designDescription, technologyImg, technologyDescription, safetyImg, safetyDescription, stock } = req.body

   return res.json(`Registrando moto con los datos: ${purpose}, ${brand}, ${model}, ${modelImg}, ${description}, ${pricePEN}, ${priceUSD}, ${tankCapacity}, ${displacement}, ${engineStrokes}, ${engineCylindres}, ${engineValves}, ${engineHP}, ${engineRPM}, ${torqueNm}, ${torqueRPM}, ${engineImg}, ${engineDescription}, ${transmissionSpeeds}, ${designImg}, ${designDescription}, ${technologyImg}, ${technologyDescription}, ${safetyImg}, ${safetyDescription}, ${stock}
`)
})

motosRouter.put('/:idMoto', (req, res) => {
   const idMoto = req.params.idMoto
   const { purpose, brand, model, modelImg, description, pricePEN, priceUSD, tankCapacity, displacement, engineStrokes, engineCylindres, engineValves, engineHP, engineRPM, torqueNm, torqueRPM, engineImg, engineDescription, transmissionSpeeds, designImg, designDescription, technologyImg, technologyDescription, safetyImg, safetyDescription, stock } = req.body

   return res.json(`Editando la moto de id: ${idMoto}, con los datos: ${purpose}, ${brand}, ${model}, ${modelImg}, ${description}, ${pricePEN}, ${priceUSD}, ${tankCapacity}, ${displacement}, ${engineStrokes}, ${engineCylindres}, ${engineValves}, ${engineHP}, ${engineRPM}, ${torqueNm}, ${torqueRPM}, ${engineImg}, ${engineDescription}, ${transmissionSpeeds}, ${designImg}, ${designDescription}, ${technologyImg}, ${technologyDescription}, ${safetyImg}, ${safetyDescription}, ${stock}`)
})

motosRouter.delete('/:idMoto', (req, res) => {
   const idMoto = req.params.idMoto
   return res.json(`Eliminando la moto de id: ${idMoto}`)
})

motosRouter.get('/:idMoto', (req, res) => {
   const idMoto = req.params.idMoto

   return res.json(`Viendo detalles del moto de id ${idMoto}`)
})

export { motosRouter }
