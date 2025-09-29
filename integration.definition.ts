import * as sdk from "@botpress/sdk"

export default new sdk.IntegrationDefinition({
  name: "support-tickets",
  version: "0.1.0",
  title: "Support Tickets",
  description: "Create support tickets via HTTP and return a ticketId",
  readme: "",
  configuration: {
    schema: sdk.z.object({
      SUPPORT_API_URL: sdk.z.string().url(),
      SUPPORT_API_TOKEN: sdk.z.string().optional(),
      AUTH_HEADER_NAME: sdk.z.string().optional(),
      TIMEOUT_MS: sdk.z.number().int().positive().optional(),
    }),
  },
  channels: {},
  actions: {
    createSupportTicket: {
      title: "Create Support Ticket",
      description: "Creates a support ticket at the configured endpoint and returns a ticketId",
      input: {
        schema: sdk.z
          .object({
            userName: sdk.z.string(),
            userEmail: sdk.z.string().email(),
            problemDescription: sdk.z.string().min(1),
          })
          .catchall(sdk.z.never()),
      },
      output: {
        schema: sdk.z
          .object({
            ticketId: sdk.z.string(),
          })
          .catchall(sdk.z.never()),
      },
      billable: false,
      cacheable: false,
      attributes: {},
    },
  },
  events: {},
  states: {},
  entities: {},
  interfaces: {},
})