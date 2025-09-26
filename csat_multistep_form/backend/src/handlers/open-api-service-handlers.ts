import type { Services } from '../services/index';

/**
 * OpenAPI operation handlers for fastify-openapi-glue
 *
 * Maps OpenAPI operationIds to service method calls.
 * Extend this class to add handlers for new entities.
 *
 * 🚨 CRITICAL: This is the ONLY place to implement business API handlers.
 * NEVER create manual route files (src/routes/*.route.ts) for business endpoints.
 * All business routes are auto-generated from OpenAPI spec.
 */
export class OpenAPIServiceHandlers {
  protected services: Services;

  constructor(services: Services) {
    this.services = services;
  }

  // Add operation handlers here that match OpenAPI operationIds
  //
  // Example:
  // async getDashboardMetrics(request: FastifyRequest) {
  //   const users = await this.services.user.list();
  //   return { data: users };
  // }
}
