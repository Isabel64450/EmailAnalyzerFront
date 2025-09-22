import { Component, JSX } from "solid-js";
import Navbar from "@components/navbar/navbarComponent";

const App: Component<{ children?: JSX.Element }> = (props) => {
  return (
    <div class="bg-gray-100">
      <div class="mx-20">
        <Navbar />
        <main>{props.children}</main>
      </div>
    </div>
  );
};

export default App;
