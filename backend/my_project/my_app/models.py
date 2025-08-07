from django.db import models

# Create your models here.
class Student(models.Model):
    title = models.CharField(max_length=200)
    faculty = models.CharField(max_length=200)
    age = models.IntegerField(blank=True, null=True)
    address = models.CharField(max_length=200, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)