from rest_framework.generics import GenericAPIView
from rest_framework.response import Response
from rest_framework import status
from ..models import Answer
from ..serializers import AnswerSerializer, AnswerInputSerializer
from rest_framework_simplejwt.authentication import JWTAuthentication
from ..permissions import ReadOnly, IsOwner
from rest_framework.permissions import IsAuthenticated
from drf_spectacular.utils import extend_schema

class AnswerListApiView(GenericAPIView):
    
    serializer_class = AnswerSerializer
    queryset = Answer.objects.all()
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated | ReadOnly]

    # 1. List all
    def get(self, request, question_id, *args, **kwargs):
        '''
        List all answers with given question_id
        '''
        answers = self.get_queryset().filter(question=question_id)
        serializer = self.get_serializer(answers, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    # 2. Create
    @extend_schema(
        request=AnswerInputSerializer,
    )
    def post(self, request, question_id, *args, **kwargs):
        '''
        Create new answer with given data
        '''
        data = {
            'body': request.data.get('body'), 
            'accepted': False,
            'user': request.user.id,
            'question': question_id
        }
        serializer = self.get_serializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        

class AnswerDetailApiView(GenericAPIView):

    serializer_class = AnswerSerializer
    queryset = Answer.objects.all()
    authentication_classes = [JWTAuthentication]
    permission_classes = [ReadOnly | (IsAuthenticated & IsOwner)]

    def get_object(self, answer_id):
        '''
        Helper method to get the object with given answer_id
        '''
        try:
            return self.get_queryset().get(id=answer_id)
        except Answer.DoesNotExist:
            return None

    # 3. Retrieve
    def get(self, request, answer_id, *args, **kwargs):
        '''
        Retrieve answer with given answer_id
        '''
        answer = self.get_object(answer_id)
        if answer is not None:
            serializer = self.get_serializer(answer)
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response({'error': 'Not found'}, status=status.HTTP_404_NOT_FOUND)

    # 4. Update
    @extend_schema(
        request=AnswerInputSerializer,
    )
    def put(self, request, answer_id, *args, **kwargs):
        '''
        Update answer with given answer_id
        '''
        answer = self.get_object(answer_id)
        if answer is not None:
            data = {
                'body': request.data.get('body'), 
                'accepted': request.data.get('accepted'),
                'user': answer.user.pk,
                'question': answer.question.pk
            }
            serializer = self.get_serializer(answer, data=data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=status.HTTP_200_OK)

            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        return Response({'error': 'Not found'}, status=status.HTTP_404_NOT_FOUND)

    # 5. Delete
    def delete(self, request, answer_id, *args, **kwargs):
        '''
        Delete answer with given answer_id
        '''
        answer = self.get_object(answer_id)
        if answer is not None:
            answer.delete()
            return Response({'success': 'Deleted successfully'}, status=status.HTTP_200_OK)

        return Response({'error': 'Not found'}, status=status.HTTP_404_NOT_FOUND)