from rest_framework import serializers
from .models import Question, Answer
from djoser.serializers import UserSerializer, UserCreateSerializer as BaseUserSerializer

# User serializers
class UserCreateSerializer(BaseUserSerializer):
    class Meta(BaseUserSerializer.Meta):
        fields = ['id', 'email', 'username', 'password']


class CommonUserSerializer(UserSerializer):
    class Meta(UserSerializer.Meta):
        fields = ['id', 'username']


# Content serializers
class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ["id", "title", "body", "timestamp", "updated", "user"]
   
    def to_representation(self, instance: Question):
        representation = super().to_representation(instance)
        representation["accepted_answer"] = instance.answers.filter(accepted=True).exists()
        representation["answers_count"] = instance.answers.count()
        representation["user"] = CommonUserSerializer(instance.user).data
        return representation


class AnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Answer
        fields = ["id", "body", "accepted", "timestamp", "updated", "user", "question"]


# drf-spectacular input serializers
class QuestionInputSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ["title", "body"]


class AnswerInputSerializer(serializers.ModelSerializer):
    class Meta:
        model = Answer
        fields = ["body", "accepted"]