import Category from "../Dto/CategoryDto/CategoryDto";
import CategoryRepository from "../repositories/CategoryRepository";

class CategoryServices {
    /// Add Category ///
    static async addCategory(category: Category) {
        return await CategoryRepository.add(category);
    }
    /// Get Categories ///
    static async getAllCategories(page: number, limit: number, search: string) {
        return await CategoryRepository.getAll(page, limit, search);
    }

    static async getCategoryById(id_categoria: number) {
        return await CategoryRepository.getById(id_categoria);
    }

    static async getCategoryByName(nombre: string) {
        return await CategoryRepository.getByName(nombre);
    }

    /// Update Category ///

    static async updateCategory(id_categoria: number, category: Category) {
        return await CategoryRepository.update(id_categoria, category);
    }

    static async updateCategoryByName(nombre_busqueda: string, category: Category) {
        return await CategoryRepository.updateByName(nombre_busqueda, category);
    }

    /// Delete Category ///

    static async deleteCategoryById(_id_categoria: number) {
        return CategoryRepository.delete(_id_categoria);
    }
    
    static async deleteCategoryByName(nombre: string) {
        return CategoryRepository.deleteByName(nombre);
    }
}
export default CategoryServices;

