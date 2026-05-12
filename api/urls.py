from django.urls import path
from .views import register, job_list
from rest_framework_simplejwt.views import TokenObtainPairView

urlpatterns = [
    path('register/', register),
    path('login/', TokenObtainPairView.as_view()),
    path('jobs/', job_list),  
]