import "./App.css";
import Header from "./components/header";
import TaskList from "./components/tasklist";
import Footer from "./components/footer";
import Counter from "./components/counter/counter";
import Timer from "./components/timer/timer";


const App = () => {
  const fname = "Kanchan";
  const lname = "Mehta";

  const getMyAge = () => {
    return parseInt(Math.random() * 100);
  };

  return (
    <div>
      <Header />
      <h1>Welcome to React</h1>
      <Counter />
      <TaskList title="My Task List" />
      <Timer />
      <Footer />
    </div>
  );
};

export default App;
