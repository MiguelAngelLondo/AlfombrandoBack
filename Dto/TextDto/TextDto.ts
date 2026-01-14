class TextDto {
  private _id_texto: number;
  private _seccion_texto: string;
  private _nombre_texto: string;
  private _contenido_texto: string;
  private _orden_texto: number | null;

  
  static readonly SECCION_LIMITS: Record<string, number> = {
  welcome: 1,
  catalogo: 1,
  about_us: 3,
  who_we_are: 1,
  tiktok: 1,
};

  constructor(
    seccion_texto: string,
    nombre_texto: string,
    contenido_texto: string,
    orden_texto?: number | null,
    id_texto?: number
  ) {
    if (!seccion_texto) throw new Error("La sección del texto no puede estar vacía");
    if (!nombre_texto) throw new Error("El nombre del texto no puede estar vacío");
    if (!contenido_texto) throw new Error("El contenido del texto no puede estar vacío");

    this._id_texto = id_texto ?? 0;
    this._seccion_texto = seccion_texto;
    this._nombre_texto = nombre_texto;
    this._contenido_texto = contenido_texto;
    this._orden_texto = orden_texto ?? null;
  }

  // 🔹 Getters
  get id_texto(): number {
    return this._id_texto;
  }

  get seccion_texto(): string {
    return this._seccion_texto;
  }

  get nombre_texto(): string {
    return this._nombre_texto;
  }

  get contenido_texto(): string {
    return this._contenido_texto;
  }

  get orden_texto(): number | null {
    return this._orden_texto;
  }

  // 🔹 Setters
  set id_texto(value: number) {
    if (value < 0) throw new Error("ID inválido");
    this._id_texto = value;
  }

  set seccion_texto(value: string) {
    if (!value) throw new Error("La sección no puede estar vacía");
    this._seccion_texto = value;
  }

  set nombre_texto(value: string) {
    if (!value) throw new Error("El nombre no puede estar vacío");
    this._nombre_texto = value;
  }

  set contenido_texto(value: string) {
    if (!value) throw new Error("El contenido no puede estar vacío");
    this._contenido_texto = value;
  }

  set orden_texto(value: number | null) {
    if (value !== null && value < 0) throw new Error("El orden debe ser positivo o null");
    this._orden_texto = value;
  }
}

export default TextDto;
