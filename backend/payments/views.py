from rest_framework import generics, permissions,status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Wallet,Transaction
from .serializers import WalletSerializer

# Create your views here.

class WalletDetailView(generics.RetrieveAPIView):
    serializer_class = WalletSerializer
    permissions_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user.wallet
    
class TopUpView(APIView):
    permissions_classes = [permissions.IsAuthenticated]

    def post(self, request):
        amount = request.data.get('amount')
        if not amount:
            return Response({'error': 'Amount is required'},
                            status=status.HTTP_400_BAD_REQUEST)
        wallet = request.user.wallet
        wallet.balance += int(amount)
        wallet.save()
    
        Transaction.objects.create(
            wallet = wallet,
            amount = amount,
            transaction_type='deposit',
        )

        return Response({'message': 'Success', 'new_balance':wallet.balance})
    
