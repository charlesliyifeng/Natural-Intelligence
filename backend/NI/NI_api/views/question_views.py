from rest_framework.generics import GenericAPIView
from rest_framework.response import Response
from rest_framework import status
from ..models import Question
from ..serializers import QuestionSerializer, QuestionInputSerializer
from rest_framework_simplejwt.authentication import JWTAuthentication
from ..permissions import ReadOnly, IsOwner
from rest_framework.permissions import IsAuthenticated
from drf_spectacular.utils import extend_schema

class QuestionListApiView(GenericAPIView):
    
    serializer_class = QuestionSerializer
    queryset = Question.objects.all()
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated | ReadOnly]

    # 1. List all
    def get(self, request, *args, **kwargs):
        '''
        List all questions
        '''
        questions = self.get_queryset()
        serializer = self.get_serializer(questions, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # 2. Create
    @extend_schema(
        request=QuestionInputSerializer,
    )
    def post(self, request, *args, **kwargs):
        '''
        Create new question with given data
        '''
        data = {
            'title': request.data.get('title'), 
            'body': request.data.get('body'), 
            'user': request.user.id
        }
        serializer = self.get_serializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class QuestionDetailApiView(GenericAPIView):

    serializer_class = QuestionSerializer
    queryset = Question.objects.all()
    authentication_classes = [JWTAuthentication]
    permission_classes = [ReadOnly | (IsAuthenticated & IsOwner)]

    def get_object(self, question_id):
        '''
        Helper method to get the object with given question_id
        '''
        try:
            return self.get_queryset().get(id=question_id)
        except Question.DoesNotExist:
            return None

    # 3. Retrieve
    def get(self, request, question_id, *args, **kwargs):
        '''
        Retrieves the question with the given question_id if exists
        '''
        question_instance = self.get_object(question_id)
        if not question_instance:
            return Response(
                {"res": "Object with question id does not exist"},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = self.get_serializer(question_instance)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # 4. Update
    @extend_schema(
        request=QuestionInputSerializer,
    )
    def put(self, request, question_id, *args, **kwargs):
        '''
        Updates the question with given question_id if exists
        '''
        question_instance = self.get_object(question_id)
        if not question_instance:
            return Response(
                {"res": "Object with question id does not exists"}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        data = {
            'title': request.data.get('title'), 
            'body': request.data.get('body'), 
            'user': question_instance.user.pk,
        }
        serializer = self.get_serializer(instance = question_instance, data=data, partial = True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # 5. Delete
    def delete(self, request, question_id, *args, **kwargs):
        '''
        Deletes the question with given question_id if exists
        '''
        question_instance = self.get_object(question_id)
        if not question_instance:
            return Response(
                {"res": "Object with question id does not exists"}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        question_instance.delete()
        return Response(
            {"res": "Object deleted!"},
            status=status.HTTP_200_OK
        )