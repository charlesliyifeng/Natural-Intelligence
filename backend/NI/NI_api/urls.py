from django.urls import path, include
from .views.question_views import (
    QuestionListApiView,
    QuestionDetailApiView,
)
from .views.answer_views import (
    AnswerListApiView,
    AnswerDetailApiView,
)

urlpatterns = [
    path('questions', QuestionListApiView.as_view()),
    path('questions/<int:question_id>/', QuestionDetailApiView.as_view()),
    path('questions/<int:question_id>/answers', AnswerListApiView.as_view()),
    path('answers/<int:answer_id>/', AnswerDetailApiView.as_view()),
]