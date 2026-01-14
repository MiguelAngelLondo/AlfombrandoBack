class brand {
    private _id_marca: number;
    private _marca: string;

    constructor(marca: string, id_marca?: number) {
        if (!marca) throw new Error('La marca no puede estar vacía');

        this._id_marca = id_marca ?? 0;
        this._marca = marca;
    }

    // Getters //

    get id_marca(): number {
        return this._id_marca;
    }

    get marca(): string {
        return this._marca;
    }

    // Setters //

    set id_marca(id_marca: number) {
        if (id_marca < 0) throw new Error('ID inválido');
        this._id_marca = id_marca;
    }

    set marca(marca: string) {
        if (!marca) throw new Error('Marca no puede estar vacía');
        this._marca = marca;
    }
}

export default brand;
