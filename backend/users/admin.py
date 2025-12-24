from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

# Register your models here.

class CustomUserAdmin(UserAdmin):
    model = User
    # XATO TUZATILDI: list_distplay -> list_display
    list_display = ['username', 'role', 'first_name', 'last_name', 'is_staff']
    
    fieldsets = UserAdmin.fieldsets + (
        (None, {'fields': ('role', 'bio', 'phone', 'avatar')}),
    )

# XATO TUZATILDI: CustomUserAdmin ni ham qo'shish kerak
admin.site.register(User, CustomUserAdmin)