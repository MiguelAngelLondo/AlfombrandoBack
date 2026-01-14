import db from '../config/config-db';
import brand from '../Dto/BrandDto/BrandDto';

class BrandRepository {

    /// Adds a new brand to the database

    static async add(brand: brand) {
        if (!brand.marca) {
            throw new Error('La marca no puede estar vacía');
        }

        const sql = `
            INSERT INTO marcas (id_marca, marca) 
            VALUES (?, ?)
        `;
        const values = [brand.id_marca, brand.marca];

        try {
            return await db.execute(sql, values);
        } catch (error) {
            throw new Error("Error al registrar la marca: " + (error as Error).message);
        }
    }

    /// Retrieves all brands from the database

   // ... (otras importaciones y código)
    
    /// Retrieves all brands from the database with pagination and search
    static async getAll(page: number, limit: number, search: string = '') {
        
        if (isNaN(page) || page < 1) page = 1;
        if (isNaN(limit) || limit < 1) limit = 6; 

        const offset = (page - 1) * limit;

        let searchCondition = '';
        let searchValues: (string | number)[] = [];

        // NOTA: Asumo que la columna de nombre en la tabla 'marcas' es 'marca'.
        if (search) {
            const searchParam = `%${search}%`;
            
            searchCondition = `
                WHERE LOWER(b.marca) LIKE LOWER(?) 
                OR CAST(b.id_marca AS CHAR) LIKE ? 
            `;
            
            searchValues = [searchParam, searchParam];
        }

        try {
            // 1. Consulta para obtener el CONTEO TOTAL
            const countSql = `
                SELECT COUNT(id_marca) AS total_count 
                FROM marcas b
                ${searchCondition}
            `;
            const [countResult]: any = await db.execute(countSql, searchValues);
            const totalCount = countResult[0].total_count;

            // 2. Consulta para obtener las marcas PAGINADAS
            const brandsSql = `
                SELECT 
                    b.id_marca,
                    b.marca  
                FROM marcas b
                ${searchCondition}
                ORDER BY b.marca ASC 
                LIMIT ? OFFSET ?
            `;
            const brandsValues = [...searchValues, limit, offset];

            const [brandsResult]: any = await db.execute(brandsSql, brandsValues);

            // 3. Retornar el objeto con las marcas y el conteo
            return {
                brands: brandsResult,
                totalCount: totalCount
            };

        } catch (error) {
            console.error("Error al obtener las marcas:", error);
            throw new Error("Error al obtener las marcas: " + (error as Error).message);
        }
    }
    
    // ... (resto del código del repositorio)

    /// Retrieves a brand by ID or name

    static async getById(id_marca: number) {
        if (!id_marca || isNaN(id_marca)) {
            throw new Error('ID inválido para buscar la marca');
        }

        const sql = 'SELECT * FROM marcas WHERE id_marca = ?';
        const values = [id_marca];

        try {
            const result: any = await db.execute(sql, values);
            return result[0][0] || null;
        } catch (error) {
            throw new Error("Error al buscar la marca por ID: " + (error as Error).message);
        }
    }

    /// Retrieves a brand by name

    static async getByName(marca: string) {
    if (!marca) {
        throw new Error('Debe proporcionar el nombre de la marca');
    }

    // Usamos LIKE para coincidencias parciales, insensible a mayúsculas/minúsculas
    const sql = 'SELECT * FROM marcas WHERE LOWER(marca) LIKE LOWER(?)';
    const values = [`%${marca}%`];

    try {
        const result: any = await db.execute(sql, values);
        return result[0]; // devolvemos array completo de coincidencias
    } catch (error) {
        throw new Error("Error al buscar la marca por nombre: " + (error as Error).message);
    }
}


    /// Updates a brand by ID

    static async update(id_marca: number, brand: brand) {
        if (!id_marca || isNaN(id_marca)) {
            throw new Error('ID inválido para actualizar la marca');
        }

        if (!brand.marca) {
            throw new Error('La marca no puede estar vacía');
        }

        const sql = 'UPDATE marcas SET marca = ? WHERE id_marca = ?';
        const values = [brand.marca, id_marca];

        try {
            const result: any = await db.execute(sql, values);
            if (result[0].affectedRows === 0) {
                throw new Error('No se encontró la marca con ese ID');
            }
            return result;
        } catch (error) {
            throw new Error("Error al actualizar la marca por ID: " + (error as Error).message);
        }
    }

    /// Updates a brand by name

    static async updateByName(marca_busqueda: string, brand: brand) {
        if (!marca_busqueda || !brand.marca) {
            throw new Error('Debe proporcionar el nombre actual y el nuevo de la marca');
        }

        const sql = 'UPDATE marcas SET marca = ? WHERE marca = ?';
        const values = [brand.marca, marca_busqueda];

        try {
            const result: any = await db.execute(sql, values);
            if (result[0].affectedRows === 0) {
                throw new Error('No se encontró la marca con ese nombre');
            }
            return result;
        } catch (error) {
            throw new Error("Error al actualizar la marca por nombre: " + (error as Error).message);
        }
    }

    /// Deletes a brand by ID

    static async delete(id_marca: number) {
        if (!id_marca || isNaN(id_marca)) {
            throw new Error('ID inválido para eliminar la marca');
        }

        const sql = 'DELETE FROM marcas WHERE id_marca = ?';
        const values = [id_marca];

        try {
            const result: any = await db.execute(sql, values);
            if (result[0].affectedRows === 0) {
                throw new Error('No se encontró la marca para eliminar');
            }
            return result;
        } catch (error) {
            throw new Error("Error al eliminar la marca: " + (error as Error).message);
        }
    }

    /// Deletes a brand by name

    static async deleteByName(marca: string) {
        if (!marca) {
            throw new Error('Debe proporcionar el nombre de la marca a eliminar');
        }

        const sql = 'DELETE FROM marcas WHERE marca = ?';
        const values = [marca];

        try {
            const result: any = await db.execute(sql, values);
            if (result[0].affectedRows === 0) {
                throw new Error('No se encontró la marca con ese nombre para eliminar');
            }
            return result;
        } catch (error) {
            throw new Error("Error al eliminar la marca por nombre: " + (error as Error).message);
        }
    }
}

export default BrandRepository;
