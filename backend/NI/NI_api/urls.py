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
    path('question/<int:question_id>/', QuestionDetailApiView.as_view()),
    path('question/<int:question_id>/answers', AnswerListApiView.as_view()),
    path('answer/<int:answer_id>/', AnswerDetailApiView.as_view()),
]