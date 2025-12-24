from django.urls import path
from .views import RegisterView, ProfileView, TeacherListView # <--- Import qiling
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('profile/', ProfileView.as_view(), name='profile'),
    
    # YANGI QATOR:
    path('teachers/', TeacherListView.as_view(), name='teachers-list'),
]