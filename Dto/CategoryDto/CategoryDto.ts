class Category {
    private _id_categoria: number;
    private _nombre: string;
    private _descripcion: string;
    private _imagen_url: string;
    private _imagen_public_id: string;

    constructor(nombre: string, descripcion: string, imagen_url: string, imagen_public_id: string, id_categoria?: number) {
        if (!nombre) throw new Error('El nombre de la categoría no puede estar vacío');
        this._id_categoria = id_categoria ?? 0;
        this._nombre = nombre;
        this._descripcion = descripcion;
        this._imagen_url = imagen_url;
        this._imagen_public_id = imagen_public_id;
    }

    // Getters
    get id_categoria(): number {
        return this._id_categoria;
    }

    get nombre(): string {
        return this._nombre;
    }

    get descripcion(): string {
        return this._descripcion;
    }

    get imagen_url(): string {
        return this._imagen_url;
    }

    get imagen_public_id(): string {
        return this._imagen_public_id;
    }

    // Setters
    set id_categoria(id_categoria: number) {
        if (id_categoria < 0) throw new Error('ID inválido');
        this._id_categoria = id_categoria;
    }

    set nombre(nombre: string) {
        if (!nombre) throw new Error('Nombre no puede estar vacío');
        this._nombre = nombre;
    }

    set descripcion(descripcion: string) {
        this._descripcion = descripcion;
    }

    set imagen_url(imagen_url: string) {
        this._imagen_url = imagen_url;
    }

    set imagen_public_id(imagen_public_id: string) {
        this._imagen_public_id = imagen_public_id;
    }
}

export default Category;