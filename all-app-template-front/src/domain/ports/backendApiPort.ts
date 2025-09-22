export interface BackendApiPort {
  testUsecase(): Promise<string>;
}
