import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { users } from '@/data/users'

export const { handlers, signIn, signOut, auth } = NextAuth({
  secret: process.env.NEXTAUTH_SECRET || 'dev-secret',

  session: {
    strategy: 'jwt',
  },

  pages: {
    signIn: '/login',
  },

  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },

      async authorize(credentials) {
        // --------------------------------------------------------
        // Find user from mock data
        // --------------------------------------------------------
        const user = users.find(
          (u) =>
            u.email === credentials?.email &&
            u.password === credentials?.password
        )

        if (!user) return null

        // --------------------------------------------------------
        // Return shape must match next-auth User type
        // --------------------------------------------------------
        return {
          id: user.id,
          name: user.name,
          email: user.email,
        }
      },
    }),
  ],

  callbacks: {
    // --------------------------------------------------------
    // Put user id into the token
    // --------------------------------------------------------
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },

    // --------------------------------------------------------
    // Expose token data to the session object
    // --------------------------------------------------------
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
      }
      return session
    },
  },
})