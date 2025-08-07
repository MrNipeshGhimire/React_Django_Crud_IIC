from django.urls import path
from .views import student_view,student_detail_view

urlpatterns = [
    path('student',student_view),
    path('student/<int:id>',student_detail_view)
]
