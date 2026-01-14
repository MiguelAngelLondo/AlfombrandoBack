import ProductRepository from '../repositories/ProductRepository';
import Product from '../Dto/ProductDto/ProductDto';

class ProductServices {

    /// Add Product ///

    static async addProduct(product: Product) {
        return await ProductRepository.add(product);
    }

    /// Get Products ///

    // Modificado para aceptar page y limit
    static async getAllProducts(page: number, limit: number, search: string) { 
        return await ProductRepository.getAll(page, limit, search); 
    }

     static async getProductByName(nombre: string) {
        return ProductRepository.getByName(nombre);
    }

    static async getProductById(id_producto: number) {
        return await ProductRepository.getById(id_producto);
    }


    // Get Products by Category ///    
    // Modificado para aceptar page y limit
    static async getProductCategoryByName(nombre: string, page: number, limit: number) {
    return await ProductRepository.getByCategoryNamePaginated(nombre, page, limit);
}
    static async getByCategoryName(categoria_nombre: string) {
        return await ProductRepository.getByCategoryName(categoria_nombre);
    }

   // Get Products by Brand ///

    static async getProductByBrandId(marca_id: number) {
        return await ProductRepository.getByBrandId(marca_id);
    }

    static async getProductByBrandName(nombre_marca: string) {
        return await ProductRepository.getByBrandName(nombre_marca);
    }

    /// Update Product ///

    static async updateProductByName(nombre: string, product: Product) {
        return await ProductRepository.updateByName(nombre, product);
    }
    static async updateProduct(id_producto: number, product: Product) {
        return await ProductRepository.update(id_producto, product);


        }
    

    /// Delete Product ///
    
    static async deleteProduct(id_producto: number) {
        return await ProductRepository.delete(id_producto);
    }

    static async deleteProductByName(nombre: string) {
        return await ProductRepository.deleteByName(nombre);
    }


}

export default ProductServices;