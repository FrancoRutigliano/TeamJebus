import AboutMe from "./components/AboutMe";
import Faq from "./components/Faq";
import Header from "./components/Header";
import Sidebar from "./components/UI/Sidebar";
function App() {
  return (
    <>
      <Header />
      <AboutMe />
      <Faq />
      <div className="text-white bg-red-600 rounded-tl-2xl rounded-bl-2xl px-2 py-6 flex flex-col justify-center fixed right-0 top-80">
        <Sidebar />
      </div>
    </>
  );
}

export default App;
