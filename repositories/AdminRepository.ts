import db from '../config/config-db';
import Admin from '../Dto/AdminDto/AdminDto';
import AuthAdminDto from '../Dto/AdminDto/AdminAuthDto';
import bcrypt from 'bcryptjs';

class AdminRepository {
  static async add(admin: Admin) {
    if (!admin.correo_admin || !admin.contrasena) throw new Error('Correo y contraseña son obligatorios');
    return db.execute('INSERT INTO Administrador (correo_admin, contrasena) VALUES (?, ?)', [admin.correo_admin, admin.contrasena]);
  }

  static async login(auth: AuthAdminDto) {
    if (!auth.correo_admin || !auth.contrasena) throw new Error('Debe proporcionar correo y contraseña');
    const [rows]: any = await db.execute('SELECT id_administrador, correo_admin, contrasena FROM Administrador WHERE correo_admin = ?', [auth.correo_admin]);
    const user = rows[0];
    if (!user) return { logged: false, status: 'Correo' };
    const isPasswordValid = await bcrypt.compare(auth.contrasena, user.contrasena);
    if (!isPasswordValid) return { logged: false, status: 'El inicio de sesión o la contraseña no son válidos' };
    return { logged: true, status: 'Autenticación exitosa', id_administrador: user.id_administrador, correo_admin: user.correo_admin };
  }

  static async getAll(page: number, limit: number, search: string) {
    // 1. Validación y cálculo de OFFSET
    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 10;
    const offset = (page - 1) * limit;

    // 2. Construir la condición de búsqueda
    let searchCondition = '';
    // Este array se usará para los parámetros de búsqueda en ambas consultas
    const searchQueryParams: (string | number)[] = []; 
    
    if (search) {
        const searchParam = `%${search}%`;
        
        // Filtramos por correo_admin y por ID (convertido a CHAR para usar LIKE)
        searchCondition = `
            WHERE LOWER(correo_admin) LIKE LOWER(?) 
            OR CAST(id_administrador AS CHAR) LIKE ? 
        `;
        
        // Los parámetros se añaden en el orden de los '?'
        searchQueryParams.push(searchParam, searchParam);
    }

    try {
        // 3. Consulta para CONTEO TOTAL (usando los parámetros de búsqueda)
        const countQuery = `
            SELECT COUNT(id_administrador) AS totalCount 
            FROM Administrador
            ${searchCondition}
        `;
        
        const [countResult]: any = await db.execute(countQuery, searchQueryParams);
        const totalCount = countResult[0].totalCount;

        // 4. Consulta para DATOS PAGINADOS (usando búsqueda, LIMIT y OFFSET)
        let dataQuery = `
            SELECT id_administrador, correo_admin 
            FROM Administrador
            ${searchCondition}
            ORDER BY id_administrador DESC 
            LIMIT ? OFFSET ?
        `;
        
        // El array de parámetros final para la consulta de datos incluye la búsqueda + paginación.
        const dataQueryParams = [...searchQueryParams, limit, offset];
        
        const [admins]: any = await db.execute(dataQuery, dataQueryParams);
        
        // 5. Retornar los datos y el conteo total
        return {
            admins,
            totalCount
        };

    } catch (error) {
        console.error("Error en AdminRepository.getAll:", error);
        throw new Error("Error al obtener la lista de Administradores.");
    }
}

  static async getById(id_administrador: number) {
    if (!id_administrador || id_administrador <= 0) throw new Error('ID inválido');
    const [rows]: any = await db.execute('SELECT * FROM Administrador WHERE id_administrador = ?', [id_administrador]);
    return rows[0] || null;
  }

  static async getByEmail(correo_admin: string) {
    if (!correo_admin) throw new Error('Debe proporcionar un correo');
    const [rows]: any = await db.execute('SELECT * FROM Administrador WHERE correo_admin = ?', [correo_admin]);
    return rows[0] || null;
  }

  static async searchByEmail(correo_admin: string) {
    if (!correo_admin) throw new Error('Debe proporcionar un correo');
    const [rows]: any = await db.execute('SELECT * FROM Administrador WHERE correo_admin LIKE ?', [`%${correo_admin}%`]);
    return rows;
  }

  static async update(id_administrador: number, admin: Admin) {
    const fields: string[] = [];
    const values: any[] = [];
    if (admin.correo_admin) { fields.push('correo_admin = ?'); values.push(admin.correo_admin); }
    if (admin.contrasena) { fields.push('contrasena = ?'); values.push(admin.contrasena); }
    if (!fields.length) return;
    values.push(id_administrador);
    await db.query(`UPDATE Administrador SET ${fields.join(', ')} WHERE id_administrador = ?`, values);
  }
  
  static async updateAdminByEmail(correo_busqueda: string, admin: Admin) {
    const fields: string[] = [];
    const values: any[] = [];
    if (admin.correo_admin) { fields.push('correo_admin = ?'); values.push(admin.correo_admin); }
    if (admin.contrasena) { fields.push('contrasena = ?'); values.push(admin.contrasena); }
    if (!fields.length) return;
    values.push(correo_busqueda);
    await db.query(`UPDATE Administrador SET ${fields.join(', ')} WHERE correo_admin = ?`, values);
  }

  static async delete(id_administrador: number) {
    if (!id_administrador || id_administrador <= 0) throw new Error('ID inválido');
    const [result]: any = await db.execute('DELETE FROM Administrador WHERE id_administrador = ?', [id_administrador]);
    if (result.affectedRows === 0) throw new Error(`No se encontró ningún administrador con ID ${id_administrador}`);
    return result;
  }

  static async deleteByEmail(correo_admin: string) {
    if (!correo_admin) throw new Error('Debe proporcionar el correo a eliminar');
    const [result]: any = await db.execute('DELETE FROM Administrador WHERE correo_admin = ?', [correo_admin]);
    if (result.affectedRows === 0) throw new Error(`No se encontró ningún administrador con correo "${correo_admin}"`);
    return result;
  }
}

export default AdminRepository;
