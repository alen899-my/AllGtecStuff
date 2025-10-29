from django.urls import path
from .views import all_movies,all_Books

urlpatterns=[
    path("movies/",all_movies),
    path("books/",all_Books)
]