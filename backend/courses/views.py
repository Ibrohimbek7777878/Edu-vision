from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics, permissions
from .models import Course, Lesson, Enrollment
# UserSerializer va Teacher ma'lumotini olish uchun
from users.serializers import UserSerializer
from .serializers import CourseSerializer, LessonSerializer, EnrollmentSerializer

class CourseListCreateView(generics.ListCreateAPIView):
    queryset = Course.objects.all().order_by('-created_at')
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_serializer_context(self):
        """
        Serializerga qo'shimcha ma'lumot yuborish (masalan, teacher's username)
        """
        context = super().get_serializer_context()
        context['request'] = self.request # request obyektini ham qo'shish
        return context

    def perform_create(self, serializer):
        serializer.save(teacher=self.request.user)

class CourseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class EnrollmentCreateView(generics.CreateAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

class MyEnrolledCoursesView(generics.ListAPIView):
    serializer_class = CourseSerializer
    permissions_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Enrollment.objects.filter(student=self.request.user)
    
class MyCreatedCoursesView(generics.ListAPIView):
    serializer_class = CourseSerializer
    permissions_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Course.objects.filter(teacher=self.request.user)
    
