from rest_framework import generics, permissions
from .serializers import RegisterSerializer, UserSerializer
from .models import User

# 1. Ro'yxatdan o'tish (Hamma kira oladi)
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,) # <--- BU JUDA MUHIM
    serializer_class = RegisterSerializer

# 2. Profilni ko'rish va tahrirlash (Faqat kirgan odam)
class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        return self.request.user

# 3. O'qituvchilarni ko'rish (Hamma uchun)
class TeacherListView(generics.ListAPIView):
    serializer_class = UserSerializer
    permission_classes = (permissions.AllowAny,) # <--- BUNI HAM TEKSHIRING
    
    def get_queryset(self):
        return User.objects.filter(role='teacher')