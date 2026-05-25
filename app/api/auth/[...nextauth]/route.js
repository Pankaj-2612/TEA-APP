import NextAuth from 'next-auth'

import GoogleProvider from 'next-auth/providers/google'
import TwitterProvider from 'next-auth/providers/twitter'
import LinkedinProvider from 'next-auth/providers/linkedin'
import GitHubProvider from 'next-auth/providers/github'
import FacebookProvider from 'next-auth/providers/facebook'
import AppleProvider from 'next-auth/providers/apple'
import mongoose from 'mongoose';
import User from '@/models/Users';



const handler = NextAuth({
  providers: [
    // OAuth authentication providers...
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET
    }),

    TwitterProvider({
      clientId: process.env.TWITTER_ID,
      clientSecret: process.env.TWITTER_SECRET
    }),
    LinkedinProvider({
      clientId: process.env.LINKEDIN_ID,
      clientSecret: process.env.LINKEDIN_SECRET
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_ID,
      clientSecret: process.env.FACEBOOK_SECRET
    }),
    AppleProvider({
      clientId: process.env.APPLE_ID,
      clientSecret: process.env.APPLE_SECRET
    }),
  ],

 callbacks: {

  async signIn({ user, account }) {

    if (
      account.provider === "google" ||
      account.provider === "github" ||
      account.provider === "facebook" ||
      account.provider === "linkedin" ||
      account.provider === "twitter" ||
      account.provider === "apple"
    ) {

      // connect db
       
           await mongoose.connect(process.env.MONGO_URI);
      // await mongoose.connect("mongodb://localhost:27017/tea-stall-management");

      // check user
      const currentUser = await User.findOne({
        email: user.email
      });

      // create user if not exists
      if (!currentUser) {

        const newUser = new User({
          email: user.email,
          name: user.name,
          username: user.email.split("@")[0],
          teaStallName: "My Tea Stall",
          favoriteTea: "Green Tea",
          upiId: "user@upi"
        });

        await newUser.save();

      }

      return true; // IMPORTANT
    }

    return true;
  }

}

})

export { handler as GET, handler as POST }