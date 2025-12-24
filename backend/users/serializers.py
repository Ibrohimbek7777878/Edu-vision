from rest_framework import serializers
from .models import User

# Ro'yxatdan o'tish uchun
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'password', 'role', 'first_name', 'last_name', 'phone')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password'],
            role=validated_data.get('role', 'student'),
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            phone=validated_data.get('phone', '')
        )
        return user

# Profil ma'lumotlarini ko'rsatish uchun
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        # 'interests' ni ham qo'shib qo'ying
        fields = ('id', 'username', 'first_name', 'last_name', 'role', 'bio', 'phone', 'avatar', 'interests')