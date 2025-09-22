import { A } from "@solidjs/router";

const Navbar = () => {
  return (
    <nav class="text-stone-700 py-4 px-6 flex justify-between items-center">
      <A
        href="/"
        class="text-lg hover:text-blue-400 transition duration-200 flex items-center space-x-2"
      >
        <img src="/src/domain/assets/favicon.ico" alt="Logo" class="w-6 h-6" />
        <span>Home</span>
      </A>
      <div class="flex space-x-10">
        <A
          href="/test-usecase"
          class="text-lg hover:text-blue-400 transition duration-200"
        >
          TestUsecase
        </A>
        <A
          href="/about"
          class="text-lg hover:text-blue-400 transition duration-200"
        >
          About
        </A>
      </div>
    </nav>
  );
};

export default Navbar;
