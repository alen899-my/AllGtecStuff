from rest_framework import serializers
from .models import Movies,Books

class MovieSerializer(serializers.ModelSerializer):
    rating = serializers.SerializerMethodField()
    rating_star = serializers.SerializerMethodField()

    class Meta:
        model = Movies
        fields = ['id', 'title', 'release_date', 'rating', 'image_url', 'rating_star']

    def get_rating(self, obj):
        """Safely return rating as float or None."""
        try:
            if obj.rating is None or str(obj.rating).strip() == "":
                return None
            return float(obj.rating)
        except Exception:
            return None

    def get_rating_star(self, obj):
        """Convert percentage rating to stars."""
        try:
            if obj.rating is None or str(obj.rating).strip() == "":
                return None
            return round((float(obj.rating) / 100) * 5, 1)
        except Exception:
            return None
class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model=Books
        fields=['id','title','img_url','price']