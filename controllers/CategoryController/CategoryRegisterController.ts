import { Request, Response } from "express";
import Category from "../../Dto/CategoryDto/CategoryDto";
import CategoryServices from "../../services/CategoryServices";

const CategoryRegisterController = async (req: Request, res: Response) => {
   
    const { nombre, descripcion, imagen_url, imagen_public_id } = req.body; 
   
    try {


        if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
            return res.status(400).json({ status: 'error', message: 'Debe proporcionar el nombre de la categoría' });
        }
        

        if (!imagen_url || typeof imagen_url !== 'string') {
            return res.status(400).json({ status: 'error', message: 'La URL de la imagen (imagen_url) es obligatoria' });
        }


        if (!imagen_public_id || typeof imagen_public_id !== 'string') {
            return res.status(400).json({ status: 'error', message: 'El ID público de la imagen (imagen_public_id) es obligatorio' });
        }
        
        

        /// Create Category ///

        // 3. Crear la instancia de Category con los nombres corregidos
        const categoria = new Category(
            nombre, 
            descripcion || '', 
            imagen_url, 
            imagen_public_id  
        );
        
        await CategoryServices.addCategory(categoria);
        
        return res.status(201).json({ status: 'success', message: 'Categoría registrada correctamente' });

        
    } catch (error) {
        // Mejorar el manejo del error para ser más específico
        console.error("Error en CategoryRegisterController:", error);
        return res.status(500).json({ 
            status: 'error', 
            message: 'Error interno del servidor al registrar la categoría',
            details: (error as Error).message
        });
    }
};

export default CategoryRegisterController;