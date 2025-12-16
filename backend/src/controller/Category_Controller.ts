import { connectDB } from "../config/db";
import { Request, Response } from "express";

/** 
* @description Crear categoria
* @route POST /categories 
*/ 
export  const createCategory = async  function ( req: Request, res: Response) { 
  console.log("req.body:", req.body);
  const {categoryName } = req.body ; 
  const db = await connectDB();
  try {
    
    if (!categoryName) 
      return  res.status(400).json({ message: "Todos los campos son obligatorios" }); 

    let sql = "INSERT INTO categories (category_name) VALUES (?)" ; 
    await db.query(sql, [categoryName]); 
    return res.status(201).json({ message: "se ha creado la categoria" }); 
  } catch (error) {
    console.error('Error al crear la categoria:', error);
    return res.status(500).json({ message: "Error del servidor" });
  }finally {
    console.log("Closing database connection");
    db.end();
  }
}

/** 
* @description Obtener todos las categorias 
* @route GET /  categories 
*/

export  const getAllCategories = async  function ( req: Request, res: Response) { 
  const db = await connectDB();
  try {
    let sql = "SELECT * FROM categories" ; 
    const [rows] = await db.query(sql); 
    return res.status(200).json(rows); 
  } catch (error) {
    console.error('Error al obtener las categorias:', error);
    return res.status(500).json({ message: "Error del servidor" });
  }finally {
    console.log("Closing database connection");
    db.end();
  } 
}

async function getCategory(id: number) {
  const db = await connectDB();
  try {
    let sql = "SELECT * FROM categories WHERE category_id = ?";
    const [rows] = await db.query(sql, [id]);
    return (rows as any[])[0];
  } catch (error) {
    console.error('Error al obtener la categoria:', error);
    throw error;
  } finally {
    console.log("Closing database connection");
    db.end();
  }
}

export const getCategoryById = async function (req: Request, res: Response) {
  const db = await connectDB();
  const { id } = req.params;
  const category = await getCategory(Number(id));
  if (!category) {
    return res.status(404).json({ message: "Categoria no encontrada" });
  }
  return res.status(200).json(category);
};

/** 
* @description Eliminar un producto 
* @route DELETE /products/:id
*/  

export  const deleteCategory = async  function ( req: Request, res: Response) { 
  const db = await connectDB();
  const { id } = req.params;
  try {
    const category = await getCategory(Number(id)); 
    if (!category) { 
      return res.status(404).json({ message: "Categoria no encontrada" }); 
    } 
    let sql = "DELETE FROM categories WHERE category_id = ?" ; 
    await db.query(sql, [id]); 
    return res.status(200).json({ message: "Categoria eliminada correctamente" }); 
  } catch (error) {
    console.error('Error al eliminar la categoria:', error);
    return res.status(500).json({ message: "Error del servidor" });
  }finally {
    console.log("Closing database connection");
    db.end();
  } 
}

/** 
* @description Actualizar un producto 
* @route PUT /products/:id 
*/

export  const updateCategory = async  function ( req: Request, res: Response) { 
  const db = await connectDB();
  const { id } = req.params;
  const { categoryName } = req.body ;  
  try {
    const category = await getCategory(Number(id));
    if (!category) { 
      return res.status(404).json({ message: "Categoria no encontrada" }); 
    }
    let sql = "UPDATE categories SET category_name = ? WHERE category_id = ?" ; 
    await db.query(sql, [categoryName, id]); 
    return res.status(200).json({ message: "Categoria actualizada correctamente" }); 
  }
  catch (error) {
    console.error('Error al actualizar la categoria:', error);
    return res.status(500).json({ message: "Error del servidor" });
  }finally {
    console.log("Closing database connection");
    db.end();
  } 
}

