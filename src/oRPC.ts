import { os } from "@orpc/server"
import type { IncomingMessage, ServerResponse } from "node:http"

export const publicProcedure = os
  .$config({
    /**
     * Disable Output Validation
     * @see https://orpc.unnoq.com/docs/openapi/advanced/disabling-output-validation
     */
    initialOutputValidationIndex: Number.NaN,
  })
  .$context<{
    request: IncomingMessage
    response: ServerResponse<IncomingMessage>
  }>()
