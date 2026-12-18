import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { StudentCard } from '../student-card/student-card';
import { Student } from '../../models/student';
import { STUDENTS } from '../../data/students-data';

@Component({
  selector: 'app-students',
  imports: [StudentCard, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {

  students: Student[] = STUDENTS;

  filteredStudents: Student[] = STUDENTS;

  selectedDepartment: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const department = params.get('department');

      this.selectedDepartment = department || '';

      if (department) {

        this.filteredStudents = this.students.filter(
          student => student.department.toLowerCase() === department.toLowerCase()
        );

      } else {

        this.filteredStudents = this.students;

      }

    });

  }

}
