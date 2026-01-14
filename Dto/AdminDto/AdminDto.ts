class Admin {
    private _id_administrador: number;
    private _correo_admin: string;
    private _contrasena: string;

    constructor(id_administrador?: number, correo_admin?: string, contrasena?: string) {
        this._id_administrador = id_administrador ?? 0;
        this._correo_admin = correo_admin ?? '';
        this._contrasena = contrasena ?? '';
    }

    // Getters
    get id_administrador(): number {
        return this._id_administrador;
    }

    get correo_admin(): string {
        return this._correo_admin;
    }

    get contrasena(): string {
        return this._contrasena;
    }

    // Setters
    set id_administrador(id_administrador: number) {
        this._id_administrador = id_administrador;
    }

    set correo_admin(correo_admin: string) {
        this._correo_admin = correo_admin;
    }

    set contrasena(contrasena: string) {
        this._contrasena = contrasena;
    }
}

export default Admin;
