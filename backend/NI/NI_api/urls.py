from django.urls import path, include
from .views import (
    QuestionListApiView,
    QuestionDetailApiView,
)

urlpatterns = [
    path('api', QuestionListApiView.as_view()),
    path('api/<int:question_id>/', QuestionDetailApiView.as_view()),
]