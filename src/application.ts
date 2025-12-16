import { OpenAPIHandler } from "@orpc/openapi/node"
import { OpenAPIReferencePlugin } from "@orpc/openapi/plugins"
import { RPCHandler } from "@orpc/server/node"
import { CORSPlugin } from "@orpc/server/plugins"
import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4"
import { NAME, VERSION } from "./configuration.ts"
import { router } from "./routes/router.ts"

const corsPlugin = new CORSPlugin({
  exposeHeaders: ["Content-Disposition"],
})

export const rpcHandler = new RPCHandler(router, {
  plugins: [corsPlugin],
})

export const openAPIHandler = new OpenAPIHandler(router, {
  plugins: [
    corsPlugin,
    new OpenAPIReferencePlugin({
      docsProvider: "scalar",
      schemaConverters: [new ZodToJsonSchemaConverter()],
      specGenerateOptions: {
        info: {
          title: NAME,
          version: VERSION,
        },
      },
    }),
  ],
})
