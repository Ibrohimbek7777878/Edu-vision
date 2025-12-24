from django.urls import path
from .views import WalletDetailView,TopUpView

urlpatterns = [
    path('', WalletDetailView.as_view(), name='my_wallet'),
    path('topup/',TopUpView.as_view(), name='top-up'),
]
