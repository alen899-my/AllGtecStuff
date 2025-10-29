from django.db import models
class Movies(models.Model):
    id=models.AutoField(primary_key=True)
    title=models.CharField(max_length=100)
    release_date=models.DateField()
    rating=models.DecimalField(max_digits=5,decimal_places=2,null=True,blank=True)
    image_url=models.CharField(max_length=1000)
    class Meta:
        managed=False
        db_table='movies'
class Books(models.Model):
    id=models.AutoField(primary_key=True)
    title=models.CharField(max_length=200)
    img_url=models.CharField(max_length=500)
    price=models.DecimalField(max_digits=5,decimal_places=2,null=True,blank=True)
    class Meta:
        managed=False
        db_table='book'