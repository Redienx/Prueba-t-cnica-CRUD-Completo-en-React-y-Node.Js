import express from 'express'; 
import dotenv from 'dotenv' ;
import productsRouter from './router/productsRoutes';
import categoriesRouter from './router/categoriesRoutes';

dotenv.config();

const port  = process.env.PORT || 4000

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/products', productsRouter);
app.use('/categories', categoriesRouter);

app.listen(port, () => {
    console.log(  `Servidor Funcionando en el puerto: ${port} ` )
})


export default app