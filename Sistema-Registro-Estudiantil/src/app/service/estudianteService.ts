import { Injectable } from '@angular/core';
import { Estudiante } from '../model/estudiante';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {

  private estudiantes: Estudiante[] = [];

  // Obtener todos los estudiantes
  getEstudiantes(): Estudiante [] {
    return [...this.estudiantes];
  }

  // Agregar un estudiante
  addEstudiante(estudiante: Estudiante): boolean {
    if (this.existeNumeroCarne(estudiante.numeroCarne)) {
      return false;
    }

    this.estudiantes.push(estudiante);
    return true;
  }

  // Actualizar un estudiante
  updateEstudiante(carneActual: string, cambios: Estudiante): boolean {
    const index = this.estudiantes.findIndex(
      (student) =>
        student.numeroCarne.trim() === carneActual.trim()
    );

    // Si no existe el estudiante
    if (index === -1) {
      return false;
    }

    // Verificar que el nuevo carné no esté duplicado
    const carneDuplicado = this.estudiantes.some(
      (student, i) =>
        i !== index &&
        student.numeroCarne.trim() === cambios.numeroCarne.trim()
    );

    if (carneDuplicado) {
      return false;
    }

    this.estudiantes[index] = cambios;
    return true;
  }

  // Eliminar un estudiante
  deleteStudent(carne: string): boolean {
    const index = this.estudiantes.findIndex(
      (student) =>
        student.numeroCarne.trim() === carne.trim()
    );

    // Si no existe
    if (index === -1) {
      return false;
    }

    this.estudiantes.splice(index, 1);
    return true;
  }

  // Buscar estudiantes por nombre o número de carné
  searchEstudiantes(termino: string): Estudiante[] {
    const texto = termino.trim().toLowerCase();

    // Si no se escribe nada, mostrar todos
    if (!texto) {
      return this.getEstudiantes();
    }

    return this.estudiantes.filter(
      (student) =>
        student.nombreCompleto.toLowerCase().includes(texto) ||
        student.numeroCarne.toLowerCase().includes(texto)
    );
  }

  // Obtener cantidad total de estudiantes
  getTotal(): number {
    return this.estudiantes.length;
  }

  // Verificar si existe un número de carné
  existeNumeroCarne(carne: string): boolean {
    return this.estudiantes.some(
      (student) =>
        student.numeroCarne.trim() === carne.trim()
    );
  }
}