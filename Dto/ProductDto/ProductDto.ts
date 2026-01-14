class Product {
    private _id_producto: number;
    private _nombre: string;
    private _descripcion: string;
    private _imagen_url: string;
    private _imagen_public_id: string;
    private _id_categoria: number;
    private _presentacion_tipo: string;
    private _presentacion_valor: string;
    private _id_marca: number;
    private _producto_base_sku?: string; 

    constructor(
        id_producto: number,
        nombre: string,
        descripcion: string,
        imagen_url: string,
        imagen_public_id: string, 
        id_categoria: number,
        presentacion_tipo: string,
        presentacion_valor: string,
        id_marca: number,
        producto_base_sku?: string 
    ) {
        this._id_producto = id_producto;
        this._nombre = nombre;
        this._descripcion = descripcion;
        this._imagen_url = imagen_url;
        this._imagen_public_id = imagen_public_id; 
        this._id_categoria = id_categoria;
        this._presentacion_tipo = presentacion_tipo;
        this._presentacion_valor = presentacion_valor;
        this._id_marca = id_marca;
        this._producto_base_sku = producto_base_sku; 
    }

    // Getters //

    get id_producto(): number {
        return this._id_producto;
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

    get id_categoria(): number {
        return this._id_categoria;
    }

    get presentacion_tipo(): string {
        return this._presentacion_tipo;
    }

    get presentacion_valor(): string {
        return this._presentacion_valor;
    }

    get id_marca(): number {
        return this._id_marca;
    }
    

    get producto_base_sku(): string | undefined {
        return this._producto_base_sku;
    }

    // Setters //

    set id_producto(id_producto: number) {
        this._id_producto = id_producto;
    }

    set nombre(nombre: string) {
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

    set id_categoria(id_categoria: number) {
        this._id_categoria = id_categoria;
    }

    set presentacion_tipo(presentacion_tipo: string) {
        this._presentacion_tipo = presentacion_tipo;
    }

    set presentacion_valor(presentacion_valor: string) {
        this._presentacion_valor = presentacion_valor;
    }

    set id_marca(id_marca: number) {
        this._id_marca = id_marca;
    }


    set producto_base_sku(producto_base_sku: string | undefined) {
        this._producto_base_sku = producto_base_sku;
    }
}

export default Product;