import api from "./api";
import { User } from "../../types/User";
import { Tokens, TokenManager } from "../helpers/tokenManager";

interface SigninData {
    email: string;
    password: string;
}

interface SignupData {
    email: string;
    username: string;
    password: string;
}

// Get current user
export async function getCurrentUser(): Promise<User> {
    const response = await api.get("auth/users/me/");
    return response.data;
}

// Sign up a new user
export async function createUser(data: SignupData): Promise<User> {
    const response = await api.post("auth/users/", data);
    return response.data;
}

// Sign in a user
export async function signinUser(data: SigninData, remember = false): Promise<User> {
    const tokens = await getTokens(data);
    TokenManager.setToken(tokens, remember);
    return getCurrentUser();
}

//
export async function checkEmailExists(email: string): Promise<boolean> {
    try {
        const response = await api.get(`auth/check-email/${email}`);
        return response.data.exists;
    } catch (error) {
        throw new Error("Failed to check this email.");
    }
}

// Get new tokens
async function getTokens(data: SigninData): Promise<Tokens> {
    const response = await api.post("auth/jwt/create/", data);
    return response.data;
}

// Sign out current user
export function signoutUser() {
    TokenManager.clearToken();
}

// delete current user
export async function deleteUser(): Promise<void> {
    await api.delete("auth/users/me/");
    TokenManager.clearToken();
}
