import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaClient } from "@prisma/client"
import { compare } from "bcryptjs"

const prisma = new PrismaClient()

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Check if credentials exist
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Find user by email
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })

        // If no user found
        if (!user) {
          return null
        }

        // Check password (assuming passwords are hashed)
        const isPasswordValid = await compare(
          credentials.password, 
          user.passwordHash || '' // Ensure a default empty string if no hash
        )

        if (!isPasswordValid) {
          return null
        }

        // Return user object if authentication is successful
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      }
    })
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      // Add role to token
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      // Add role to session
      session.user.role = token.role
      return session
    }
  },
  events: {
    async signIn(message) {
      console.log('User signed in:', message.user.email)
    }
  },
  // Configure session and JWT settings
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  }
})

export { handler as GET, handler as POST }
