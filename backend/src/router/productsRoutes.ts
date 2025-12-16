import { Router } from "express";
import { body } from "express-validator";
import {
    createProduct,
    getAllProducts,
    getProductById,
    deleteProduct,
    updateProduct
} from "../controller/Product_controller";

const productsRouter = Router();

// Rutas para productos

productsRouter.post('/',
   body('productName').notEmpty().withMessage('El nombre del producto es obligatorio'),
   body('description').notEmpty().withMessage('La descripcion es obligatoria'),
   body('price').isFloat({ gt: 0 }).withMessage('El precio debe ser un numero mayor que cero'),
   body('categoryId').isInt().withMessage('El ID de la categoria debe ser un numero entero'),
   createProduct
);

productsRouter.get('/', getAllProducts);

productsRouter.get('/:id', getProductById);

productsRouter.delete('/:id', deleteProduct);
productsRouter.put('/:id',
   body('productName').notEmpty().withMessage('El nombre del producto es obligatorio'),
   body('description').notEmpty().withMessage('La descripcion es obligatoria'),
   body('price').isFloat({ gt: 0 }).withMessage('El precio debe ser un numero mayor que cero'),
   body('categoryId').isInt().withMessage('El ID de la categoria debe ser un numero entero'),
   updateProduct
);


export default productsRouter;