import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Mi primer proyecto Angular';
  contador = 0;

  textoPlano = 'Este texto representa un dato sensible.';
  fraseSecreta = '';
  textoDescifrado = '';
  estadoCrypto = '';

  resultadoCifrado = {
    ciphertextB64: '',
    saltB64: '',
    ivB64: ''
  };

  incrementar(): void {
    this.contador++;
  }

  reiniciar(): void {
    this.contador = 0;
  }

  async cifrarTexto(): Promise<void> {
    if (!this.textoPlano.trim()) {
      this.estadoCrypto = 'Escribe un texto para cifrar.';
      return;
    }

    if (!this.fraseSecreta.trim()) {
      this.estadoCrypto = 'Escribe una frase secreta para generar la clave.';
      return;
    }

    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const clave = await this.derivarClaveDesdeFrase(this.fraseSecreta, salt);
      const datos = new TextEncoder().encode(this.textoPlano);

      const cifradoBuffer = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: this.aArrayBuffer(iv) },
        clave,
        datos
      );

      this.resultadoCifrado = {
        ciphertextB64: this.bytesABase64(new Uint8Array(cifradoBuffer)),
        saltB64: this.bytesABase64(salt),
        ivB64: this.bytesABase64(iv)
      };

      this.textoDescifrado = '';
      this.estadoCrypto = 'Texto cifrado correctamente. Ahora puedes intentar descifrarlo.';
    } catch {
      this.estadoCrypto = 'No se pudo cifrar el texto.';
    }
  }

  async descifrarTexto(): Promise<void> {
    if (!this.fraseSecreta.trim()) {
      this.estadoCrypto = 'Escribe la frase secreta usada para cifrar.';
      return;
    }

    if (!this.resultadoCifrado.ciphertextB64) {
      this.estadoCrypto = 'Primero debes cifrar un texto.';
      return;
    }

    try {
      const salt = this.base64ABytes(this.resultadoCifrado.saltB64);
      const iv = this.base64ABytes(this.resultadoCifrado.ivB64);
      const ciphertext = this.base64ABytes(this.resultadoCifrado.ciphertextB64);
      const clave = await this.derivarClaveDesdeFrase(this.fraseSecreta, salt);

      const planoBuffer = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: this.aArrayBuffer(iv) },
        clave,
        this.aArrayBuffer(ciphertext)
      );

      this.textoDescifrado = new TextDecoder().decode(planoBuffer);
      this.estadoCrypto = 'Descifrado correcto. Si cambias la frase, fallara.';
    } catch {
      this.textoDescifrado = '';
      this.estadoCrypto = 'No se pudo descifrar. La frase secreta es incorrecta o los datos fueron alterados.';
    }
  }

  private async derivarClaveDesdeFrase(frase: string, salt: Uint8Array): Promise<CryptoKey> {
    const materialClave = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(frase),
      'PBKDF2',
      false,
      ['deriveKey']
    );

    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: this.aArrayBuffer(salt),
        iterations: 100000,
        hash: 'SHA-256'
      },
      materialClave,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  private bytesABase64(bytes: Uint8Array): string {
    const textoBinario = String.fromCharCode(...bytes);
    return btoa(textoBinario);
  }

  private base64ABytes(base64: string): Uint8Array {
    const binario = atob(base64);
    return Uint8Array.from(binario, (caracter) => caracter.charCodeAt(0));
  }

  private aArrayBuffer(bytes: Uint8Array): ArrayBuffer {
    const copia = new Uint8Array(bytes.length);
    copia.set(bytes);
    return copia.buffer;
  }
}
