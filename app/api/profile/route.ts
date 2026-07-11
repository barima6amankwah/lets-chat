import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
   try {
      const { name, username, imageUrl } = await req.json();
      const profile = await currentProfile();

      if (!profile) {
         return new NextResponse("Unauthorized", { status: 401 });
      }

      if (!name) {
         return new NextResponse("Name is required", { status: 400 });
      }

      if (username) {
         // Perform case-insensitive search for existing username
         const existingProfile = await db.profile.findFirst({
            where: {
               username: {
                  equals: username,
                  mode: "insensitive"
               },
               NOT: {
                  id: profile.id
               }
            }
         });

         if (existingProfile) {
            return new NextResponse("Username already taken", { status: 409 });
         }
      }

      const updatedProfile = await db.profile.update({
         where: {
            id: profile.id
         },
         data: {
            name,
            username: username || null,
            imageUrl
         }
      });

      return NextResponse.json(updatedProfile);
   } catch (error) {
      console.log("[PROFILE_PATCH]", error);
      return new NextResponse("Internal Error", { status: 500 });
   }
}
