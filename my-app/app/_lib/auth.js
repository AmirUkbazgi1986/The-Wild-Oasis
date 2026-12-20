import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { getGuest, createGuest } from "./data-service.js";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    authorized({ auth, request }) {
      return !!auth?.user;
    },
    async signIn({ user, account, profile }) {
      try {
        const existingGuest = await getGuest(user.email);
        console.log("existingGuest", existingGuest);
        if (!existingGuest) {
          await createGuest({ email: user.email, fullName: user.name });
        }
        return true;
      } catch (error) {
        console.error("Error during sign in:", error);
        return false;
      }
    },
    async session({ session, user }) {
      // Add user ID to session object
      const guest = await getGuest(session.user.email);
      if (guest) {
        session.user.guestId = guest.id;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
};

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth(authOptions);

/*
Your auth.js is now following a clear authentication flow. Let's walk through exactly how the data travels between Google, NextAuth, your data-service.js, and Supabase.

There are three important callbacks in your configuration:
1. signIn() – checks whether the guest exists and creates one if necessary.
2. session() – retrieves the guest's database ID and adds it to the session.
3. authorized() – checks whether the user is authenticated before allowing access to protected routes.

1. The overall data flow

1. User signs in with Google

Google provides the user's email, name and profile information.
, imagine Google returns:
user = {
  name: "John Smith",
  email: "john@gmail.com",
  image: "profile-image-url"
};

2. NextAuth signIn() callback

Receives the Google user information.

3. getGuest(user.email)

Queries Supabase to check whether this guest already exists.
Guest exists
No new guest is created.

Guest doesn't exist
createGuest() inserts a new row.



4. User successfully signs in

NextAuth creates the authenticated session.

5. session() callback

Retrieves the guest from Supabase using the session email.

session = {
  user: {
    id: 12,
    name: "John Smith",
    email: "john@gmail.com",
    image: "profile-image-url"
  },
  expires: "..."
};

6. Guest ID added to session
*/
