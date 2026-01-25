import {User} from "@/service/db/db.collections";

export async function getUserByEmail(email: string) {
    return User.findOne({ email });
}

export async function createUser(user: any) {
    const now = new Date().toISOString();

    const newUser = {
        name: user.name,
        email: user.email,
        image: user.image,
        role: "user",        // default role
        isBlocked: false,
        createdAt: now,
        updatedAt: now,
    };

    await User.insertOne(newUser);
    return newUser;
}