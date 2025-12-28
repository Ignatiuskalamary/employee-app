import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../employee.service';
import { Employee } from '../employee.model';
import { Observable, startWith, map } from 'rxjs';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatChipsModule,
    MatAutocompleteModule,
  ],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css'],
})
export class EmployeeFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  employeeForm: FormGroup;
  isEditing: boolean = false;
  editingId: string | null = null;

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
  skillsControl = new FormControl('');
  filteredSkills: Observable<string[]>;

  constructor() {
    this.filteredSkills = this.skillsControl.valueChanges.pipe(
      startWith(''),
      map((value: string | null) =>
        value ? this._filter(value) : this.availableSkills.slice()
      )
    );

    this.employeeForm = this.fb.group({
      firstName: [
        '',
        [
          Validators.required,
          Validators.maxLength(50),
          Validators.minLength(3),
          Validators.pattern('^[a-zA-Z ]*$'),
        ],
      ],
      lastName: [
        '',
        [
          Validators.required,
          Validators.maxLength(50),
          Validators.minLength(3),
          Validators.pattern('^[a-zA-Z ]*$'),
        ],
      ],
      email: ['', [Validators.required, Validators.email]],
      // skillsets: [[], [Validators.required, Validators.minLength(1)]],
      skillsets: [[], [Validators.required, Validators.minLength(1)]],

      position: ['', [Validators.required]],
      salary: [
        null,
        [Validators.required, Validators.min(10000), Validators.max(999999)],
      ],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.isEditing = true;
        this.editingId = id;
        this.loadEmployeeData(id);
      } else {
        this.isEditing = false;
        this.editingId = null;
        this.resetForm();
      }
    });

    this.employeeForm.get('skillsets')?.valueChanges.subscribe((value) => {
      this.selectedSkills = value || [];
    });
  }

  loadEmployeeData(id: string): void {
    const employee = this.employeeService.getEmployee(id);
    if (employee) {
      this.employeeForm.patchValue(employee);
      this.selectedSkills = employee.skillsets || [];

      this.employeeForm.get('skillsets')?.setValue(this.selectedSkills);
    } else {
      this.router.navigate(['/']);
    }
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.availableSkills.filter(
      (skill) =>
        skill.toLowerCase().includes(filterValue) &&
        !this.selectedSkills.includes(skill)
    );
  }

  addSkill(event: any): void {
    const value = (
      event.target?.value ||
      this.skillsControl.value ||
      ''
    ).trim();

    if (value && !this.selectedSkills.includes(value)) {
      this.selectedSkills.push(value);
      this.updateSkillsFormControl();
      this.skillsControl.setValue('');
    }
  }

  addFromAutocomplete(skill: string): void {
    if (skill && !this.selectedSkills.includes(skill)) {
      this.selectedSkills.push(skill);
      this.updateSkillsFormControl();
      this.skillsControl.setValue('');
    }
  }

  removeSkill(skill: string): void {
    const index = this.selectedSkills.indexOf(skill);
    if (index >= 0) {
      this.selectedSkills.splice(index, 1);
      this.updateSkillsFormControl();
    }
  }

  private updateSkillsFormControl(): void {
    this.employeeForm.get('skillsets')?.setValue([...this.selectedSkills]);
    this.employeeForm.get('skillsets')?.markAsTouched();
  }

  private resetForm(): void {
    this.employeeForm.reset();
    this.selectedSkills = [];
    this.skillsControl.setValue('');
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();

      if (!this.selectedSkills.length) {
        this.employeeForm.get('skillsets')?.markAsTouched();
        alert('Please select at least one skill.');
      }
      return;
    }

    const employeeData = this.employeeForm.value as Omit<Employee, 'id'>;

    if (this.isEditing && this.editingId) {
      this.employeeService.updateEmployee(this.editingId, employeeData);
    } else {
      this.employeeService.addEmployee(employeeData);
    }

    this.router.navigate(['/']);
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}
