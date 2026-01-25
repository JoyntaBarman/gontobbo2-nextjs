import NextAuth, {NextAuthOptions} from "next-auth"
import {authOptions, provider} from "@/service/auth/provider.auth";
import {MongoDBAdapter} from "@auth/mongodb-adapter";
import {createUser, getUserByEmail} from "@/lib/db";

// const customMongoDBAdapter = (clientPromise: any) => {
//     const baseAdapter = MongoDBAdapter(clientPromise, {
//         databaseName: "gontobbo",
//     });
//     return {
//         ...baseAdapter,
//         async createUser(user: any) {
//             const now = (new Date()).toISOString();
//             // @ts-ignore
//             return baseAdapter.createUser({
//                 ...user,
//                 role: "user",
//                 isBlocked: false,
//                 createdAt: now,
//                 updatedAt: now,
//             } as any);
//         },
//
//         async updateUser(data: any) {
//             const now = (new Date()).toISOString();
//
//             // @ts-ignore
//             return baseAdapter.updateUser({
//                 ...data,
//                 updatedAt: now,
//             } as any);
//         }
//     }
// }


// export const authOptions : NextAuthOptions  = {
//     // adapter: customMongoDBAdapter(client) as any,
//     providers: provider,
//     secret: process.env.NEXTAUTH_SECRET,
//     session: {
//         strategy: "jwt",
//         maxAge: 30 * 24 * 60 * 60,
//     },
//     callbacks: {
//         async signIn({ user, account }) {
//             if (account?.provider === "google") {
//                 const existingUser = await getUserByEmail(user.email!);
//
//                 if (!existingUser) {
//                     await createUser(user);
//                 }
//             }
//             return true;
//         },
//         async jwt({token, user} : {token: any, user: any}) {
//             // if (user) {
//             //     token.role = user.role;
//             //     token.id = user.id;
//             // }
//             // return token
//
//             if (user) {
//                 const dbUser = await getUserByEmail(user.email!);
//
//                 if (dbUser) {
//                     token.id = dbUser._id.toString();
//                     token.role = dbUser.role;
//                     token.isBlocked = dbUser.isBlocked;
//                 }
//             }
//             return token;
//         },
//         async session({session, token}: {session: any, token: any}) {
//             // session.user.role = token.role;
//             // session.user.id = token.id;
//             // return session
//
//             session.user.id = token.id;
//             session.user.role = token.role;
//             session.user.isBlocked = token.isBlocked;
//             return session;
//         },
//     },
//     cookies: {
//         sessionToken: {
//             name: "g_token",
//             options: {
//                 httpOnly: process.env.NODE_ENV === "production",
//                 sameSite: "lax",
//                 path: "/",
//                 secure: true,
//             }
//         },
//         csrfToken: {
//             name: "g_c",
//             options: {
//                 httpOnly: true,
//                 sameSite: "lax",
//                 path: "/",
//                 secure: true,
//             }
//         },
//         callbackUrl: {
//             name: "g_callback",
//             options: {
//                 httpOnly: true,
//                 sameSite: "lax",
//             }
//         }
//     }
// }

const handler = NextAuth(authOptions);

export {handler as GET, handler as POST};