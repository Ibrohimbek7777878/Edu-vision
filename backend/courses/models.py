from django.db import models
from django.conf import settings
# Create your models here.

class Course(models.Model):
    CATEGORY_CHOCIES = (
        ('int', 'IT & Programing'),
        ('design', 'Design'),
        ('business', 'Buisness'),
        ('cokking', 'Cooking'),
        ('other', 'Other'),
    )

    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='courses')
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=200, choices=CATEGORY_CHOCIES, default='other')
    price = models.DecimalField(max_digits=100, decimal_places=5, default=0)
    thumbnail = models.ImageField(upload_to='course_thumbnails/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    
class Lesson(models.Model):
    course= models.ForeignKey(Course, on_delete=models.CASCADE, related_name='lessons')
    title = models.CharField(max_length=200)
    video_url = models.FileField(upload_to='course_videos/', blank=True, null=True)
    duration = models.CharField(max_length=200, help_text="Ex: 10:05")
    is_free = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=1)

    def __str__(self):
        return f"{self.course.title} - {self.title}"
    
class Enrollment(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='enrollments')
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    enrolled_At = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'course')

        def __str__(self):
            return f"{self.student.username} -> {self.course.title}"
    