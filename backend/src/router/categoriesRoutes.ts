import { Router } from "express";
import { body } from "express-validator";
import { createCategory, getAllCategories, getCategoryById, deleteCategory, updateCategory
} from "../controller/Category_Controller";


const categoriesRouter = Router();

// Rutas para categorias

categoriesRouter.post('/', 
   body('categoryName').notEmpty().withMessage('El nombre de la categoria es obligatorio'),
   createCategory
);

categoriesRouter.get('/', getAllCategories);

categoriesRouter.get('/:id', getCategoryById);
categoriesRouter.delete('/:id', deleteCategory);

categoriesRouter.put('/:id',
   body('categoryName').notEmpty().withMessage('El nombre de la categoria es obligatorio'),
   updateCategory
);


export default categoriesRouter;