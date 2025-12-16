const beforeTimeMs = performance.now()

import {
  OPENAPI_PREFIX,
  RPC_PREFIX,
  VERSION,
  prettyMilliseconds,
} from "./configuration.ts"
import { createServer } from "node:http"
import util from "node:util"
import { openAPIHandler, rpcHandler } from "./application.ts"
import { HOST, PORT } from "./configuration.ts"

const server = createServer(async (request, response) => {
  const resultRPC = await rpcHandler.handle(request, response, {
    prefix: RPC_PREFIX,
    context: {
      request,
      response,
    },
  })
  if (resultRPC.matched) {
    return
  }

  const resultOpenAPI = await openAPIHandler.handle(request, response, {
    prefix: OPENAPI_PREFIX,
    context: {
      request,
      response,
    },
  })
  if (resultOpenAPI.matched) {
    return
  }

  response.statusCode = 404
  response.end("Not Found")
})

const gracefulShutdown = async (): Promise<void> => {
  server.close((error) => {
    if (error != null) {
      console.error("Error during server shutdown:", error)
      return process.exit(1)
    }
    process.exit(0)
  })
}
process.on("SIGTERM", gracefulShutdown)
process.on("SIGINT", gracefulShutdown)

server.listen(PORT, HOST, () => {
  const afterTimeMs = performance.now()
  const elapsedTimeMs = afterTimeMs - beforeTimeMs

  const address = JSON.stringify(server.address())
  console.log(
    `API ${util.styleText("bold", `v${VERSION}`)} listening at ${util.styleText("cyan", address)}`,
  )
  console.log(`Ready in ${prettyMilliseconds(elapsedTimeMs)}`)
  console.log()
})
