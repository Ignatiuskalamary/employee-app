import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    RouterLink,
    CurrencyPipe,
    DecimalPipe,
  ],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css'],
})
export class EmployeeListComponent implements OnInit, AfterViewInit {
  dataSource = new MatTableDataSource<Employee>([]);
  displayedColumns: string[] = [
    'firstName',
    'lastName',
    'email',
    'skillsets',
    'position',
    'salary',
    'actions',
  ];
  availableSkills: string[] = [
    'Angular',
    'React',
    'Vue.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Python',
    'Java',
    'C#',
    'PHP',
    'HTML/CSS',
    'SQL',
    'MongoDB',
    'AWS',
    'Docker',
    'Git',
    'Agile/Scrum',
    'UI/UX Design',
    'Testing',
    'DevOps',
  ];
  selectedSkills: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) {}
  getSkillsDisplay(skillsets: string[]): string {
    return skillsets.join(', ');
  }
  ngOnInit(): void {
    this.employeeService.getEmployees().subscribe((employees) => {
      this.dataSource.data = employees;
      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  onEdit(id: string): void {
    this.router.navigate(['/employee/edit', id]);
  }

  onDelete(id: string): void {
    this.employeeService.deleteEmployee(id);
  }
}
