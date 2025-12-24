from django.urls import path
from .views import (
    CourseListCreateView, 
    CourseDetailView,
    EnrollmentCreateView,
    MyEnrolledCoursesView,
    MyCreatedCoursesView
)
urlpatterns = [
    path('', CourseListCreateView.as_view(), name='course_list'),
    path('<int:pk>/', CourseDetailView.as_view(), name='course_detail'),
    path('enroll/',EnrollmentCreateView.as_view(), name='enroll_course'),

    path('my-enrollments/', MyEnrolledCoursesView.as_view(), name='my-enrollments'),
    path('my-created/', MyCreatedCoursesView.as_view(), name='my-created-corses'),
]

