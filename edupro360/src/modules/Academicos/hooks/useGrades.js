import { useQuery } from '@tanstack/react-query';
import { academicosService } from '../services/academicosService';

export const useGrades = (filters = {}) => {
  return useQuery({
    queryKey: ['grades', filters],
    queryFn: () => academicosService.getGrades(filters),
  });
};

export const useStudentReport = (studentId) => {
  return useQuery({
    queryKey: ['student-report', studentId],
    queryFn: () => academicosService.getStudentReport(studentId),
    enabled: !!studentId,
  });
};
