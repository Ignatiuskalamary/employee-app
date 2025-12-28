import { Injectable } from '@angular/core';
import { Employee } from './employee.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private employeesSubject = new BehaviorSubject<Employee[]>([]);
  public employees$ = this.employeesSubject.asObservable();

  constructor() {
    this.loadEmployees();
  }
  private loadEmployees(): void {
    const data = localStorage.getItem('employees');
    const employees: Employee[] = data ? JSON.parse(data) : [];
    this.employeesSubject.next(employees);
  }

  private saveEmployees(employees: Employee[]): void {
    localStorage.setItem('employees', JSON.stringify(employees));
    this.employeesSubject.next(employees);
  }
  
  getEmployees(): Observable<Employee[]> {
    return this.employees$;
  }

  getEmployee(id: string): Employee | undefined {
    return this.employeesSubject.getValue().find((e) => e.id === id);
  }

  addEmployee(employee: Omit<Employee, 'id'>): void {
    const employees = this.employeesSubject.getValue();
    const newEmployee: Employee = {
      id: crypto.randomUUID(),
      ...employee,
    };
    this.saveEmployees([...employees, newEmployee]);
  }

  updateEmployee(id: string, updatedEmployee: Omit<Employee, 'id'>): void {
    const employees = this.employeesSubject.getValue();
    const index = employees.findIndex((e) => e.id === id);
    if (index !== -1) {
      employees[index] = { id, ...updatedEmployee };
      this.saveEmployees([...employees]);
    }
  }

  deleteEmployee(id: string): void {
    if (confirm('Are you sure you want to delete this employee record?')) {
      const employees = this.employeesSubject.getValue();
      const filteredEmployees = employees.filter((e) => e.id !== id);
      this.saveEmployees(filteredEmployees);
    }
  }
}
