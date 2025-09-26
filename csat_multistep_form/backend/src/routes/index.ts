import healthRoutes from './health.route';

/**
 * Route exports
 *
 * 🚨 CRITICAL: Only infrastructure routes are exported here.
 *
 * Health route is kept as a traditional route since it's infrastructure/monitoring,
 * not part of the business API that should be in the OpenAPI specification.
 *
 * 📝 IMPORTANT: How Business API Routes Work:
 * ============================================
 * Business API routes (survey sessions, navigation, progress, etc.) are NOT defined 
 * in traditional route files. Instead, they are:
 * 
 * 1. Defined in: /openapi/openapi_spec.yaml (OpenAPI 3.1 specification)
 * 2. Handled by: fastify-openapi-glue plugin (see /backend/src/plugins/openapi-glue.ts)
 * 3. Implemented in: /backend/src/handlers/open-api-service-handlers.ts
 * 
 * The fastify-openapi-glue plugin automatically:
 * - Reads the OpenAPI specification
 * - Creates all the routes defined in the spec
 * - Maps them to handler functions based on operationId
 * - Validates requests/responses against the OpenAPI schema
 * 
 * This means you DON'T need to manually create route files for business endpoints!
 * The entire API is driven by the OpenAPI specification.
 *
 * ❌ NEVER add business route exports here (dashboard, user, product, survey, etc.)
 * ✅ ONLY add infrastructure routes (health, monitoring, metrics, etc.)
 * 
 * To add new business endpoints:
 * 1. Update /openapi/openapi_spec.yaml
 * 2. Run 'pnpm generate-types' to update TypeScript types
 * 3. Implement the handler in open-api-service-handlers.ts
 */
export { healthRoutes };
