import db from '../config/config-db';
import Product from '../Dto/ProductDto/ProductDto';

class ProductRepository {

  /// Adds a new product to the database
  static async add(product: Product) {
    if (
      !product.nombre || 
      !product.descripcion || 
      !product.imagen_url || 
      !product.imagen_public_id || 
      !product.id_categoria || 
      !product.presentacion_tipo || 
      !product.presentacion_valor || 
      !product.id_marca ||
      !product.producto_base_sku 
    ) {
      throw new Error("Todos los campos del producto son obligatorios.");
    }

    const sql = `
      INSERT INTO productos 
      (nombre, descripcion, imagen_url, imagen_public_id, id_categoria, presentacion_tipo, presentacion_valor, id_marca, producto_base_sku) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [
      product.nombre,
      product.descripcion,
      product.imagen_url,
      product.imagen_public_id,
      product.id_categoria,
      product.presentacion_tipo,
      product.presentacion_valor,
      product.id_marca,
      product.producto_base_sku 
    ];


    return db.execute(sql, values);

  }

  /// Retrieves all products from the database with PAGINATION (for Admin Panel)
  static async getAll(page: number, limit: number, search: string = '') {
        if (isNaN(page) || page < 1) page = 1;
        if (isNaN(limit) || limit < 1) limit = 6;
        
        const offset = (page - 1) * limit;

        // Construir la condición de búsqueda
        let searchCondition = '';
        let searchValues: (string | number)[] = [];

        if (search) {
            const searchParam = `%${search}%`;
            
            searchCondition = `
                WHERE LOWER(p.nombre) LIKE LOWER(?) 
                OR CAST(p.id_producto AS CHAR) LIKE ? 
            `;
            
            searchValues = [searchParam, searchParam];
        }

        // 1. Consulta para obtener el CONTEO TOTAL
        const countSql = `
            SELECT COUNT(id_producto) AS total_count 
            FROM productos p
            ${searchCondition}
        `;
        const [countResult]: any = await db.execute(countSql, searchValues);
        const totalCount = countResult[0].total_count;

        // 2. Consulta para obtener los productos PAGINADOS
        const productsSql = `
            SELECT 
                p.id_producto,
                p.nombre,
                p.descripcion,
                p.imagen_url,
                c.nombre AS categoria_nombre,
                p.presentacion_tipo,
                p.presentacion_valor,
                m.marca AS marca_nombre
            FROM productos p
            JOIN categoria c ON p.id_categoria = c.id_categoria
            JOIN marcas m ON p.id_marca = m.id_marca
            ${searchCondition}
            ORDER BY 
                p.producto_base_sku ASC, 
                p.presentacion_valor ASC 
            LIMIT ? OFFSET ?
        `;
        // Los valores para esta consulta son: (search values), limit, offset
        const productsValues = [...searchValues, limit, offset];

        const [productsResult]: any = await db.execute(productsSql, productsValues);

        return {
            products: productsResult,
            totalCount: totalCount
        };
  }

  /// Retrieves a product by ID (incluye imagen_public_id)
  static async getById(id_producto: number) {
    if (!id_producto || isNaN(id_producto)) {
      throw new Error("Debe proporcionar un ID válido");
    }

    const sql = `
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.imagen_url,
        p.imagen_public_id,
        p.id_categoria,
        p.presentacion_tipo,
        p.presentacion_valor,
        p.id_marca,
        p.producto_base_sku 
      FROM productos p
      WHERE p.id_producto = ?
    `;
    const [result]: any = await db.execute(sql, [id_producto]);
    return result[0] || null;
  }

  /// Retrieves products by category ID with PAGINATION (CATALOGO WEB)
  static async getByCategoryNamePaginated(nombre: string, page: number, limit: number) {
    if (!nombre) {
        throw new Error("Debe proporcionar el nombre de la categoría");
    }

    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 12;

    const offset = (page - 1) * limit;

    // 1. Obtener ID de categoría por nombre
    const catSql = `
        SELECT id_categoria 
        FROM categoria 
        WHERE LOWER(nombre) = LOWER(?)
        LIMIT 1
    `;
    const [catResult]: any = await db.execute(catSql, [nombre]);

    if (!catResult.length) {
        throw new Error("No existe una categoría con ese nombre.");
    }

    const categoria_id = catResult[0].id_categoria;

    // 2. Conteo total
    const countSql = `
        SELECT COUNT(*) AS total_count
        FROM productos 
        WHERE id_categoria = ?
    `;
    const [countResult]: any = await db.execute(countSql, [categoria_id]);
    const totalCount = countResult[0].total_count;

    // 3. Productos paginados
    const productsSql = `
        SELECT 
            p.id_producto,
            p.nombre,
            p.descripcion,
            p.imagen_url,
            c.nombre AS categoria_nombre,
            p.presentacion_tipo,
            p.presentacion_valor,
            m.marca AS marca_nombre
        FROM productos p
        JOIN categoria c ON p.id_categoria = c.id_categoria
        JOIN marcas m ON p.id_marca = m.id_marca
        WHERE p.id_categoria = ?
        ORDER BY 
            p.producto_base_sku ASC, 
            p.presentacion_valor ASC 
        LIMIT ? OFFSET ?
    `;
    
    const [productsResult]: any = await db.execute(productsSql, [
        categoria_id,
        limit,
        offset
    ]);

    return {
        products: productsResult,
        totalCount: totalCount
    };
}


  /// Retrieves products by brand ID (without imagen_public_id)
  static async getByBrandId(marca_id: number) {
    if (!marca_id || isNaN(marca_id)) {
      throw new Error("Debe proporcionar un ID de marca válido");
    }

    const sql = `
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.imagen_url,
        c.nombre AS categoria_nombre,
        p.presentacion_tipo,
        p.presentacion_valor,
        m.marca AS marca_nombre
      FROM productos p
      JOIN categoria c ON p.id_categoria = c.id_categoria
      JOIN marcas m ON p.id_marca = m.id_marca
      WHERE p.id_marca = ?
      ORDER BY 
        p.producto_base_sku ASC, 
        p.presentacion_valor ASC 
    `;
    const [result]: any = await db.execute(sql, [marca_id]);
    return result;
  }

  /// Retrieves products by category name (without imagen_public_id)
  static async getByCategoryName(categoria_nombre: string) {
    if (!categoria_nombre) {
      throw new Error("Debe proporcionar el nombre de la categoría");
    }

    const sql = `
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.imagen_url,
        c.nombre AS categoria_nombre,
        p.presentacion_tipo,
        p.presentacion_valor,
        m.marca AS marca_nombre
      FROM productos p
      JOIN categoria c ON p.id_categoria = c.id
      JOIN marcas m ON p.id_marca = m.id
      WHERE c.nombre = ?
      ORDER BY 
        p.producto_base_sku ASC, 
        p.presentacion_valor ASC 
    `;
    const [result]: any = await db.execute(sql, [categoria_nombre]);
    return result;
  }

  /// Retrieves products by brand name (without imagen_public_id)
  static async getByBrandName(nombre_marca: string) {
    if (!nombre_marca) {
      throw new Error("Debe proporcionar el nombre de la marca");
    }

    const sql = `
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.imagen_url,
        c.nombre AS categoria_nombre,
        p.presentacion_tipo,
        p.presentacion_valor,
        m.marca AS marca_nombre
      FROM productos p
      JOIN categoria c ON p.id_categoria = c.id
      JOIN marcas m ON p.id_marca = m.id
      WHERE m.marca = ?
      ORDER BY 
        p.producto_base_sku ASC, 
        p.presentacion_valor ASC 
    `;
    const [result]: any = await db.execute(sql, [nombre_marca]);
    return result;
  }

  /// Retrieves products by name (partial match, without imagen_public_id)
  static async getByName(nombre: string) {
    if (!nombre) {
      throw new Error("Debe proporcionar un nombre válido");
    }

    const sql = `
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.imagen_url,
        c.nombre AS categoria_nombre,
        p.presentacion_tipo,
        p.presentacion_valor,
        m.marca AS marca_nombre
      FROM productos p
      JOIN categoria c ON p.id_categoria = c.id
      JOIN marcas m ON p.id_marca = m.id
      WHERE LOWER(p.nombre) LIKE LOWER(?)
      ORDER BY 
        p.producto_base_sku ASC, 
        p.presentacion_valor ASC 
    `;
    const values = [`%${nombre}%`];

    try {
      const [result]: any = await db.execute(sql, values);
      return result;
    } catch (error) {
      throw new Error("Error al buscar el producto por nombre: " + (error as Error).message);
    }
  }

  /// Updates a product by ID (including imagen_public_id)
  static async update(id_producto: number, product: Product) {
    if (!id_producto || isNaN(id_producto)) {
      throw new Error("Debe proporcionar un ID válido");
    }

    const existing = await this.getById(id_producto);
    if (!existing) {
      throw new Error(`No existe un producto con ID ${id_producto}`);
    }

    const sql = `
      UPDATE productos 
      SET nombre = ?, descripcion = ?, imagen_url = ?, imagen_public_id = ?, id_categoria = ?, presentacion_tipo = ?, presentacion_valor = ?, id_marca = ?, producto_base_sku = ?
      WHERE id_producto = ?
    `;
    const values = [
      product.nombre,
      product.descripcion,
      product.imagen_url,
      product.imagen_public_id,
      product.id_categoria,
      product.presentacion_tipo,
      product.presentacion_valor,
      product.id_marca,
      product.producto_base_sku, 
      id_producto
    ];

    return db.execute(sql, values);
  }

  /// Updates a product by name (sin actualizar imagen_public_id)
  static async updateByName(nombre: string, product: Product) {
    if (!nombre) {
      throw new Error("Debe proporcionar el nombre actual del producto");
    }

    const existing = await this.getByName(nombre);
    if (!existing) {
      throw new Error(`No existe un producto con el nombre "${nombre}"`);
    }

    const sql = `
      UPDATE productos 
      SET nombre = ?, descripcion = ?, imagen_url = ?, id_categoria = ?, presentacion_tipo = ?, presentacion_valor = ?, id_marca = ?, producto_base_sku = ? 
      WHERE nombre = ?
    `;
    const values = [
      product.nombre,
      product.descripcion,
      product.imagen_url,
      product.id_categoria,
      product.presentacion_tipo,
      product.presentacion_valor,
      product.id_marca,
      product.producto_base_sku, // NUEVO: Valor del SKU base
      nombre
    ];

    const [result]: any = await db.execute(sql, values);
    return result;
  }

  /// Deletes a product by ID
  static async delete(id_producto: number) {
    if (!id_producto || isNaN(id_producto)) {
      throw new Error("Debe proporcionar un ID válido");
    }

    const existing = await this.getById(id_producto);
    if (!existing) {
      throw new Error(`No existe un producto con ID ${id_producto}`);
    }

    const sql = 'DELETE FROM productos WHERE id_producto = ?';
    const [result]: any = await db.execute(sql, [id_producto]);
    return result;
  }

  /// Deletes a product by name
  static async deleteByName(nombre: string) {
    if (!nombre) {
      throw new Error("Debe proporcionar el nombre del producto");
    }

    const existing = await this.getByName(nombre);
    if (!existing) {
      throw new Error(`No existe un producto con el nombre "${nombre}"`);
    }

    const sql = 'DELETE FROM productos WHERE nombre = ?';
    const [result]: any = await db.execute(sql, [nombre]);
    return result;
  }

  /// Get imagen_public_id by product ID (solo interno)
  static async getPublicIdById(id_producto: number) {
    const sql = 'SELECT imagen_public_id FROM productos WHERE id_producto = ?';
    const [result]: any = await db.execute(sql, [id_producto]);
    return result[0]?.imagen_public_id || null;
  }
}

export default ProductRepository;