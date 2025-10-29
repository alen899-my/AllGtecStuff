from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Movies,Books
from .serializers import MovieSerializer,BookSerializer

@api_view(['GET'])
def all_movies(request):
    movies=Movies.objects.all()
    serializer=MovieSerializer(movies,many=True)
    return Response(serializer.data)

@api_view(['GET'])
def all_Books(request):
    books=Books.objects.all()

    sererializer=BookSerializer(books,many=True)
    return Response(sererializer.data)