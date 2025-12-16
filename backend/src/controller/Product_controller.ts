import { connectDB } from "../config/db";
import { Request, Response } from "express";

/** 
* @description Crear producto 
* @route POST /products 
*/ 
export  const createProduct = async  function ( req: Request, res: Response) {
  console.log("req.body:", req.body);
  const { productName, description, price, categoryId } = req.body ; 
  const db = await connectDB();
  try {
    if (!productName || !description || !price || !categoryId) 
      return  res.status(400).json({ message: "Todos los campos son obligatorios" }); 

    let sql = "INSERT INTO products (product_name, description, price, category_id) VALUES (?, ?, ?, ?)" ; 
    
    await db.query(sql, [productName, description, price, categoryId]); 

    return res.status(201).json({ message: "se ha creado el producto" }); 
  } catch (error) {
    console.error('Error al crear el producto:', error);
    return res.status(500).json({ message: "Error del servidor" });
  }finally {
    console.log("Closing database connection");
    db.end();
  }
}

/** 
* @description Obtener todos los productos 
* @route GET /products 
*/

export  const getAllProducts = async  function ( req: Request, res: Response) { 
  const db = await connectDB();
  try {
    let sql = "SELECT * FROM products" ; 
    const [rows] = await db.query(sql); 
    return res.status(200).json(rows); 
  } catch (error) {
    console.error('Error al obtener los productos:', error);
    return res.status(500).json({ message: "Error del servidor" });
  }finally {
    console.log("Closing database connection");
    db.end();
  } 
}

async function getProduct(id: number) {
  const db = await connectDB();
  try {
    let sql = "SELECT * FROM products WHERE product_id = ?";
    const [rows] = await db.query(sql, [id]);
    return (rows as any[])[0];
  } catch (error) {
    console.error('Error al obtener el producto:', error);
    throw error;
  } finally {
    db.end();
  }
}

export const getProductById = async function (req: Request, res: Response) {
  const db = await connectDB();
  const { id } = req.params;
  const product = await getProduct(Number(id));
  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }
  return res.status(200).json(product);
};

/** 
* @description Eliminar un producto 
* @route DELETE /products/:id
*/  

export  const deleteProduct = async  function ( req: Request, res: Response) { 
  const db = await connectDB();
  const { id } = req.params;
  try {
    const product = await getProduct(Number(id)); 
    if (!product) { 
      return res.status(404).json({ message: "Producto no encontrado" }); 
    } 
    let sql = "DELETE FROM products WHERE product_id = ?" ; 
    await db.query(sql, [id]); 
    return res.status(200).json({ message: "Producto eliminado correctamente" }); 
  } catch (error) {
    console.error('Error al eliminar el producto:', error);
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

export  const updateProduct = async  function ( req: Request, res: Response) { 
  const db = await connectDB();
  const { id } = req.params;
  const { productName, description, price, categoryId } = req.body ;  
  try {
    const product = await getProduct(Number(id));
    if (!product) { 
      return res.status(404).json({ message: "Producto no encontrado" }); 
    }
    let sql = "UPDATE products SET product_name = ?, description = ?, price = ?, category_id = ? WHERE product_id = ?" ; 
    await db.query(sql, [productName, description, price, categoryId, id]); 
    return res.status(200).json({ message: "Producto actualizado correctamente" }); 
  }
  catch (error) {
    console.error('Error al actualizar el producto:', error);
    return res.status(500).json({ message: "Error del servidor" });
  }finally {
    console.log("Closing database connection");
    db.end();
  } 
}

