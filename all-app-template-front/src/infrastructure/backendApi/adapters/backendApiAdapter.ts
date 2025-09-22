import { BackendApiPort } from "@ports/backendApiPort";
import envConfig from "@envConfig";

export class BackendApiAdapter implements BackendApiPort {
  private backendFullUrl!: string;

  constructor() {
    this.buildBackendUrl();
  }

  public async testUsecase(): Promise<string> {
    const response = await fetch(`${this.backendFullUrl}/test-usecase`);
    return response.text();
  }

  private buildBackendUrl(): void {
    console.log(envConfig);
    this.backendFullUrl =
      envConfig.backend.baseUrl + envConfig.backend.basePrefix;
  }
}
