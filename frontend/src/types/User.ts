export type User = {
    id: number;
    username: string;
};

export function newUser(userID = -1, name = ""): User {
    const newUser: User = {
        id: userID,
        username: name,
    };

    return newUser;
}
