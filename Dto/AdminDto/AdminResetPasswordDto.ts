class ResetPasswordDto {
  private _token!: string;
  private _newPassword!: string;

  constructor(token: string, newPassword: string) {
    this.token = token;
    this.newPassword = newPassword;
  }

  get token(): string {
    return this._token;
  }

  get newPassword(): string {
    return this._newPassword;
  }

  set token(token: string) {
    if (!token || token.trim().length === 0) {
      throw new Error("El token no puede estar vacío");
    }
    this._token = token;
  }

  set newPassword(newPassword: string) {
    if (!newPassword || newPassword.trim().length === 0) {
      throw new Error("La nueva contraseña no puede estar vacía");
    }
    if (newPassword.length < 8) {
      throw new Error("La contraseña debe tener al menos 8 caracteres");
    }
    this._newPassword = newPassword;
  }
}

export default ResetPasswordDto;
