from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from jobs.models import Job
from jobs.serializers import Jobserializer
@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if User.objects.filter(username=username).exists():
        return Response({"error": "User already exists"}, status=400)

    User.objects.create_user(username=username, password=password)
    return Response({"message": "User created successfully"})


@api_view(['GET'])
#@permission_classes([IsAuthenticated])
def job_list(request):
    jobs = Job.objects.all()
    serializer = Jobserializer(jobs, many=True)
    return Response(serializer.data)