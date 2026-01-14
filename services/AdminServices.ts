import AdminRepository from '../repositories/AdminRepository';
import Admin from '../Dto/AdminDto/AdminDto';
import AuthAdminDto from '../Dto/AdminDto/AdminAuthDto';
import generateHash from '../Helpers/generateHash';

class AdminServices {
  static async addAdmin(admin: Admin) {
    admin.contrasena = await generateHash(admin.contrasena);
    return await AdminRepository.add(admin);
  }

  static async getAllAdmins(page: number, limit: number, search: string) {
    return await AdminRepository.getAll(page, limit, search);
  }

  static async getAdminById(id_administrador: number) {
    return await AdminRepository.getById(id_administrador);
  }

  static async getAdminByEmail(correo_admin: string) {
    return await AdminRepository.getByEmail(correo_admin);
  }

  static async searchAdminsByEmail(correo_admin: string) {
    return await AdminRepository.searchByEmail(correo_admin);
  }

  static async updateAdmin(id_administrador: number, admin: Admin) {
    if (admin.contrasena) {
      admin.contrasena = await generateHash(admin.contrasena);
    }
    return await AdminRepository.update(id_administrador, admin);
  }

  static async updateAdminByEmail(correo_admin: string, admin: Admin) {
    if (admin.contrasena) {
      admin.contrasena = await generateHash(admin.contrasena);
    }
    return await AdminRepository.updateAdminByEmail(correo_admin, admin);
  }

  static async deleteAdmin(id_administrador: number) {
    return await AdminRepository.delete(id_administrador);
  }

  static async deleteAdminByEmail(correo_admin: string) {
    return await AdminRepository.deleteByEmail(correo_admin);
  }

  static async AdminLogin(auth: AuthAdminDto) {
    return await AdminRepository.login(auth);
  }

  static async resetPassword(userId: number, newPassword: string) {
    const hashedPassword = await generateHash(newPassword);
    return await AdminRepository.update(userId, { contrasena: hashedPassword } as Admin);
  }
}

export default AdminServices;
