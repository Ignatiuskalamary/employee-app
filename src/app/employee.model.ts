export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  skillsets: string[]; 
  position: string;
  salary: number | null;
}