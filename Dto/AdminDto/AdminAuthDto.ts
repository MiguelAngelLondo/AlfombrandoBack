class AuthAdminDto {
    private _correo_admin: string;
    private _contrasena: string;

    constructor(correo_admin: string, contrasena: string) {
        this._correo_admin = correo_admin;
        this._contrasena = contrasena;
    }

    // Getters
    get correo_admin(): string {
        return this._correo_admin;
    }
    
    get contrasena(): string {
        return this._contrasena;
    }

    // Setters
    set correo_admin(correo_admin: string) {
        if (!correo_admin) throw new Error('correo_admin no puede estar vacío');
        this._correo_admin = correo_admin;
    }

    set contrasena(contrasena: string) {
        if (!contrasena) throw new Error('contraseña no puede estar vacía');
        this._contrasena = contrasena;
    }
}

export default AuthAdminDto;

