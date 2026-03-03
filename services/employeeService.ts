
import { User, Role } from '../types';
import { MOCK_USERS } from '../constants';

class EmployeeService {
  private users: User[] = [...MOCK_USERS];

  async getEmployees(): Promise<User[]> {
    return new Promise((resolve) => {
      // Retornamos todos excepto administradores generales si fuera necesario filtrar
      setTimeout(() => resolve(this.users), 300);
    });
  }

  async getHarvers(): Promise<User[]> {
    return this.users.filter(u => u.role === Role.HARVER);
  }

  async updateRole(userId: string, newRole: Role): Promise<boolean> {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      user.role = newRole;
      return true;
    }
    return false;
  }

  async getEmployeePerformance(userId: string): Promise<any> {
    // Simulación de métricas de rendimiento
    return {
      tasksCompleted: 45,
      attendanceRate: '98%',
      lastActive: new Date().toISOString()
    };
  }
}

export const employeeService = new EmployeeService();
