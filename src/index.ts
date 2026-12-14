import colors from 'colors'
import server from './server'
import { connectDB } from './config/db'


const port = process.env.PORT || 4000

connectDB()

server.listen(port, () => {
  console.log(colors.cyan.bold(`REST API funcionando en el puerto ${port}`))
}) 