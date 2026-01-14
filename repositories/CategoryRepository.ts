import Category from "../Dto/CategoryDto/CategoryDto";

import db from "../config/config-db";



class CategoryRepository {



/// Adds a new category to the database

static async add(category: Category) {

if (!category.nombre) {

throw new Error("El nombre de la categoría es obligatorio.");

}



const sql = `INSERT INTO categoria (nombre, descripcion, imagen_url, imagen_public_id) VALUES (?, ?, ?, ?)`;



try {

const [result] = await db.execute(sql, [

category.nombre,

category.descripcion,

category.imagen_url,

category.imagen_public_id

]);

return result;

} catch (error) {

throw new Error("Error al registrar la categoría: " + (error as Error).message);

}

}



/// Retrieves all categories from the database

static async getAll(page: number, limit: number, search: string = '') {
        
    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 6;

    const offset = (page - 1) * limit;

    let searchCondition = '';
    let searchValues: (string | number)[] = [];

    if (search) {
        const searchParam = `%${search}%`;
        
        searchCondition = `
            WHERE LOWER(c.nombre) LIKE LOWER(?) 
            OR CAST(c.id_categoria AS CHAR) LIKE ? 
        `;
        
        searchValues = [searchParam, searchParam];
    }

    try {
        // 1. Consulta para obtener el CONTEO TOTAL
        const countSql = `
            SELECT COUNT(id_categoria) AS total_count 
            FROM categoria c
            ${searchCondition}
        `;
        const [countResult]: any = await db.execute(countSql, searchValues);
        const totalCount = countResult[0].total_count;

        // 2. Consulta para obtener las categorías PAGINADAS (¡USANDO ALIAS!)
        const categoriesSql = `
            SELECT 
                c.id_categoria AS id_categoria,
                c.nombre AS nombre,
                c.descripcion AS descripcion, 
                c.imagen_url AS imagen_url 
            FROM categoria c
            ${searchCondition}
            ORDER BY c.nombre ASC 
            LIMIT ? OFFSET ?
        `;
        const categoriesValues = [...searchValues, limit, offset];

        const [categoriesResult]: any = await db.execute(categoriesSql, categoriesValues);

        // ⭐ NO OLVIDES REVISAR EL LOG ANTES DE RETORNAR ⭐

        return {
            categories: categoriesResult,
            totalCount: totalCount
        };

    } catch (error) {
        console.error("Error al obtener las categorías:", error);
        throw new Error("Error al obtener las categorías: " + (error as Error).message);
    }
}

/// Retrieves a category by ID

static async getById(id_categoria: number) {

if (!id_categoria || id_categoria <= 0) {

throw new Error("ID inválido");

}



const sql = 'SELECT * FROM categoria WHERE id_categoria = ?';

const [result]: any = await db.execute(sql, [id_categoria]);

return result[0] || null;

}



/// Retrieves a category by name

static async getByName(nombre: string) {

if (!nombre) {

throw new Error("Debe proporcionar un nombre válido");

}



const sql = 'SELECT * FROM categoria WHERE LOWER(nombre) LIKE LOWER(?)';

const values = [`%${nombre}%`];



try {

const [result]: any = await db.execute(sql, values);

return result;

} catch (error) {

throw new Error("Error al buscar la categoría por nombre: " + (error as Error).message);

}

}



/// Updates a category by ID

static async update(id_categoria: number, category: Category) {

if (!id_categoria || id_categoria <= 0) {

throw new Error("ID inválido");

}

if (!category.nombre) {

throw new Error("El nuevo nombre de la categoría es obligatorio");

}



const sql = `

UPDATE categoria

SET nombre = ?, descripcion = ?, imagen_url = ?, imagen_public_id = ?

WHERE id_categoria = ?

`;

const [result]: any = await db.execute(sql, [

category.nombre,

category.descripcion,

category.imagen_url,

category.imagen_public_id,

id_categoria

]);



if (result.affectedRows === 0) {

throw new Error(`No se encontró ninguna categoría con ID ${id_categoria}`);

}



return result;

}



/// Updates a category by name

static async updateByName(nombre_busqueda: string, category: Category) {

if (!nombre_busqueda) {

throw new Error("Debe proporcionar el nombre actual de la categoría");

}

if (!category.nombre) {

throw new Error("Debe proporcionar el nuevo nombre de la categoría");

}



const sql = `

UPDATE categoria

SET nombre = ?, descripcion = ?, imagen_url = ?, imagen_public_id = ?

WHERE nombre = ?

`;

const [result]: any = await db.execute(sql, [

category.nombre,

category.descripcion,

category.imagen_url,

category.imagen_public_id,

nombre_busqueda

]);



if (result.affectedRows === 0) {

throw new Error(`No se encontró ninguna categoría con el nombre "${nombre_busqueda}"`);

}



return result;

}



/// Deletes a category by ID

static async delete(id_categoria: number) {

if (!id_categoria || id_categoria <= 0) {

throw new Error("ID inválido");

}



const sql = 'DELETE FROM categoria WHERE id_categoria = ?';

const [result]: any = await db.execute(sql, [id_categoria]);



if (result.affectedRows === 0) {

throw new Error(`No se encontró ninguna categoría con ID ${id_categoria}`);

}



return result;

}



/// Deletes a category by name

static async deleteByName(nombre: string) {

if (!nombre) {

throw new Error("Debe proporcionar el nombre de la categoría");

}



const sql = 'DELETE FROM categoria WHERE nombre = ?';

const [result]: any = await db.execute(sql, [nombre]);



if (result.affectedRows === 0) {

throw new Error(`No se encontró ninguna categoría con el nombre "${nombre}"`);

}



return result;

}

}



export default CategoryRepository;

