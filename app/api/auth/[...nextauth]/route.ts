import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

const handler = NextAuth({
    providers: [
        GoogleProvider({
            // what the FLIP
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            authorization: {
                params: {
                    // request minimal permissions - only profile and email (read-only)
                    scope: "openid profile email"
                }
            }
        })
    ],
    pages: {
        signIn: '/',
    },
    callbacks: {
        async jwt({ token, account, profile }) {
            // add profile information to the token
            if (account && profile) {
                token.id = profile.sub
                token.image = profile.image
            }
            return token
        },
        async session({ session, token }) {
            // send properties to the client
            if (session.user) {
                session.user.id = token.id as string
            }
            return session
        }
    },
    session: {
        strategy: "jwt",
    },
})

export { handler as GET, handler as POST }
