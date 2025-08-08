import ControlledForm from "./components/ControlledForm";
import GrowingBox from "./components/GrowingBox";
import InfiniteScrollBoxes from "./components/InfiniteScrollBoxes";
import RandomBox from "./components/RandomBox";
import UncontrolledForm from "./components/UncontrolledForm";

const App = () => {
  return (
    <div className="bg-gray-400 min-h-[200vh] flex justify-center items-center text-white">
      <InfiniteScrollBoxes />
    </div>
  );
};

export default App;
