from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('student', 'Student'),
        ('teacher', 'Teacher'),
        ('admin', 'Admin'),
    )
    
    # Mana shu qator admin panel uchun juda muhim
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='student')
    
    bio = models.TextField(blank=True, null=True)
    phone = models.CharField(max_length=15, blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True, default='avatars/default.png')
             
    interests = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.username} ({self.role})"
