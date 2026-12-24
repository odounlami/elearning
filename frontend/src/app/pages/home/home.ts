import { AfterViewInit, Component, ElementRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CoursesService } from '../../core/courses/courses.service';
import { Course } from '../../shared/models/course';
import { CourseCard } from '../../shared/components/course-card/course-card';
import { floatBooks, revealPage } from '../../shared/utils/page-motion';

@Component({imports:[RouterLink,CourseCard],templateUrl:'./home.html'})
export class Home implements AfterViewInit {
  private readonly service=inject(CoursesService);
  private readonly host=inject(ElementRef<HTMLElement>);
  readonly courses=signal<Course[]>([]);
  readonly loading=signal(true);
  readonly loadError=signal(false);

  constructor(){ this.loadCourses(); }

  loadCourses(): void {
    this.loading.set(true);
    this.loadError.set(false);
    this.service.list().subscribe({
      next:c=>{this.courses.set(c.slice(0,3));this.loading.set(false);},
      error:()=>{this.courses.set([]);this.loadError.set(true);this.loading.set(false);}
    });
  }

  ngAfterViewInit():void{
    revealPage(this.host);
    floatBooks(this.host);
  }
}