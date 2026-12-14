import passport from "passport";
import {Strategy as GoogleStrategy} from "passport-google-oauth20";
import User from "../models/User.js";
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,              //identifies your application to google
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,      //Secret credential used by your backend
    callbackURL: process.env.GOOGLE_CALLBACK_URL,        //Backend URL where google redirects after authentication
},

async(accessToken,refreshToken,profile,done)=>{   //accessToken- used to access permitted google resources, Can obtain new access tokens when issued
    try{                                          //profile -contains authenticated  google user's profile
        const googleId= profile.id;   //done - callback is used to report auth result
        const name=profile.displayName;
        const email=profile.emails?.[0]?.value;
        const emailVerified=profile._json?.email_verified;

        if(!email || emailVerified !==true){
            return done(null,false);
        }

        //check already exists

        let user=await User.findOne({
            where:{googleID:googleId},
        });

        //link only when goodle confirms the email is verified
        if(user){
            return done(null,user);
        }

        if(user){
            user.googleID=googleID;
            await user.save();

            return done(null,user);
        }

        //creating new google customer
        user = await User.create({
            googleID:googleId,
            name:name,
            email:email,
            password:null,
            role:"customer",
        });

        return done(null,user);
    }
    catch(error){
        return done(error,null)
    }
 }
 )
);