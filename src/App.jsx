import "./App.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  const notic = () => toast("success");

  return (
    <div>
      <button onClick={notic}>click on me</button>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        rtl={false}
      />
    </div>
  );
}

export default App;
