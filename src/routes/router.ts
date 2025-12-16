import * as z from "zod"
import { publicProcedure } from "../oRPC.ts"

export const router = {
  callback: publicProcedure
    .route({
      method: "GET",
      path: "/whatever",
      successStatus: 302,
      outputStructure: "detailed",
    })
    .handler(async () => {
      return {
        headers: {
          location: "/some-url",
        },
      }
    }),

  greeting: publicProcedure
    .route({ method: "GET", path: "/greeting" })
    .input(
      z.object({
        name: z.string().min(1).max(100),
      }),
    )
    .output(
      z.object({
        now: z.date(),
        hello: z.string(),
      }),
    )
    .handler(async ({ input }) => {
      return {
        now: new Date(),
        hello: `Hello ${input.name}!`,
      }
    }),
}
