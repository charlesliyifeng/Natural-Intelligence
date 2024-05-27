export type User = {
    id: number;
    username: string;
};

export function newUser(userID = -1, name = "NO_NAME"): User {
    const newUser: User = {
        id: userID,
        username: name,
    };

    return newUser;
}

export type UserDetails = {
    id: number;
    name: string;
    email: string;
    password: string;
    createdAt: string;
    updatedAt: string;
};

export function newUserDetails(userID = -1, name = ""): UserDetails {
    const newUser: UserDetails = {
        id: userID,
        name: name,
        email: "",
        password: "",
        createdAt: "",
        updatedAt: "",
    };

    return newUser;
}
