import Brand from "../Dto/BrandDto/BrandDto";
import BrandRepository from "../repositories/BrandRepository";

class BrandServices {

    /// Add Brand ///

    static async addBrand(brand: Brand) {
        return await BrandRepository.add(brand);
    }

    /// Get Brands ///  
    static async getAllBrands(page: number, limit: number, search: string) {
        return await BrandRepository.getAll(page, limit, search);
    }
    static async getBrandById(id_marca: number) {
        return await BrandRepository.getById(id_marca);
    }
    static async getBrandByName(marca: string) {
        return await BrandRepository.getByName(marca);
    }

    /// Update Brand ///

    static async updateBrand(id_marca: number, brand: Brand) {
        return await BrandRepository.update(id_marca, brand);
    }
    static async updateBrandByName(marca_busqueda: string, brand: Brand) {
        return await BrandRepository.updateByName(marca_busqueda, brand);
    }

    /// Delete Brand ///
    
    static async deleteBrandById(id_marca: number) {
        return await BrandRepository.delete(id_marca);
    }

    static async deleteBrandByName(marca: string) {
        return await BrandRepository.deleteByName(marca);
    }

}

export default BrandServices;