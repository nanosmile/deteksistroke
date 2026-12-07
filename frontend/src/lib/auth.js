import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { apiPost } from '@/lib/api';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ account, profile }) {
      return true;
    },
    async jwt({ token, account, trigger, session: updateData }) {
      // Tangani event update() dari client side
      if (trigger === 'update' && updateData) {
        if (updateData.profileCompleted !== undefined) {
          token.profileCompleted = updateData.profileCompleted;
        }
        if (updateData.nama && token.backendUser) {
          token.backendUser.nama = updateData.nama;
        }
        if (updateData.no_whatsapp && token.backendUser) {
          token.backendUser.no_whatsapp = updateData.no_whatsapp;
        }
      }

      // Saat pertama login, exchange Google token ke JWT backend kita
      if (account?.id_token) {
        try {
          const result = await apiPost('/api/auth/google', {
            id_token: account.id_token,
          });
          token.backendToken      = result.token;
          token.backendUser       = result.user;
          token.profileCompleted  = result.profile_completed;
        } catch (err) {
          console.error('Backend auth error:', err);
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.backendToken      = token.backendToken;
      session.backendUser       = token.backendUser;
      session.profileCompleted  = token.profileCompleted;
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error:  '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
