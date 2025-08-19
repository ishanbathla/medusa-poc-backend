import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";

export default async function getApiKey({ container }: any) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const apiKeyService = container.resolve(Modules.API_KEY);

  try {
    const apiKeys = await apiKeyService.listApiKeys({
      type: "publishable",
    });

    if (apiKeys.length > 0) {
      const apiKey = apiKeys[0];
      logger.info(`API Key found: ${apiKey.token}`);
      logger.info(`API Key title: ${apiKey.title}`);
      return apiKey.token;
    } else {
      logger.info("No publishable API keys found");
      return null;
    }
  } catch (error) {
    logger.error("Error retrieving API key:", error);
    return null;
  }
} 