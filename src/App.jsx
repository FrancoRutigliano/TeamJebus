import AboutMe from "./components/AboutMe";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Localization from "./components/Localization";
import Sidebar from "./components/UI/Sidebar";
import Space1 from "./components/UI/Space1";
import Space2 from "./components/UI/Space2";
function App() {
  return (
    <>
      <Header />
      <AboutMe />
      <Faq />
      <Space1 />
      <Localization />
      <Space2 />
      <Contact/>
      <Footer/>
      <div className="text-white bg-red-600 rounded-tl-2xl rounded-bl-2xl px-2 py-6 flex flex-col justify-center fixed right-0 top-80">
        <Sidebar />
      </div>
    </>
  );
}

export default App;
