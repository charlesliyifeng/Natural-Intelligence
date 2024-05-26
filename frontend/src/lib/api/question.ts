import api from "./api";
import { Question } from "../../types/Question";
import QuestionSerializer from "../serializers/QuestionSerializer";

const serializer = new QuestionSerializer();

// get questions list
export async function getQuestions(): Promise<Question[]> {
    const response = await api.get("questions");
    return serializer.deserializeList(response.data);
}

// get question by id
export async function getQuestion(id: number): Promise<Question> {
    const response = await api.get(`question/${id}/`);
    return serializer.deserialize(response.data);
}
