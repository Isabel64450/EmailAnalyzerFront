import { createSignal, onMount } from "solid-js";
import { BackendApiPort } from "@ports/backendApiPort";
import { BackendApiAdapter } from "@infra/backendApi/adapters/backendApiAdapter";
import { LocalStoragePort } from "@ports/localStoragePort";
import { LocalStorageAdapter } from "@infra/localStorage/adapters/localStorageAdapter";

const backendApiAdapter: BackendApiPort = new BackendApiAdapter();
const localStorageAdapter: LocalStoragePort = new LocalStorageAdapter();

const fetchTestData = async () => {
  const response = await backendApiAdapter.testUsecase();
  if (!response) {
    throw new Error("Failed to fetch test usecase data");
  }

  localStorageAdapter.setArray("responses", response);
  return response;
};

const TestUsecasePage = () => {
  const [responseCount, setResponseCount] = createSignal(0);

  // Function to fetch data and update the counter
  const handleFetchData = async () => {
    try {
      await fetchTestData();
      updateCounter();
    } catch (error) {
      console.error(error);
    }
  };

  // Function to update the counter based on localStorage
  const updateCounter = () => {
    const responses = localStorageAdapter.getArray("responses");
    setResponseCount(responses.length);
  };

  // Initialize the counter on page load
  onMount(() => {
    updateCounter();
  });

  return (
    <main class="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 class="text-4xl font-bold text-gray-800 mb-6">Test Usecase</h1>
      <button
        onClick={handleFetchData}
        class="px-4 py-2 bg-blue-500 text-white font-medium rounded shadow-lg cursor-pointer
 hover:bg-blue-600 hover:shadow-xl focus:outline-none transition duration-200"
      >
        Fetch Data
      </button>
      <p class="mt-4 text-lg text-gray-700">
        Number of requests made:{" "}
        <span class="font-semibold text-gray-900">{responseCount()}</span>
      </p>
    </main>
  );
};

export default TestUsecasePage;
