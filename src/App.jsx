import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import ProgressResolve from "./Components/ProgressResolve/ProgressResolve";
import CustomersTickets from "./Components/CustomersTickets/CustomersTickets";
import Footer from "./Components/Footer/Footer";

const fetchPromise = async () => {
  const res = await fetch("/customer.json");
  return res.json();
};
const customerData = fetchPromise();

function App() {
  const [count, setCount] = useState(0);
  const [progress, setProgress] = useState([]);
  const [solve, setSolve] = useState([]);

  const countHandler = (item) => {
    setCount(count + 1);

    inProgress(item);
  };

  // console.log(progress);
  const inProgress = (d) => {
    const prog = [...progress, d];
    setProgress(prog);
  };
  const solveHandler = (item) => {
    const resolve = progress.filter((pro) => item.id !== pro.id);

    setProgress(resolve);
    const data = [...solve, item];
    setSolve(data);
    setCount(count - 1);
  };

  return (
    <>
      <Navbar></Navbar>
      <ProgressResolve count={count} solve={solve}></ProgressResolve>

      <CustomersTickets
        customerData={customerData}
        countHandler={countHandler}
        progress={progress}
        solveHandler={solveHandler}
        solve={solve}
      ></CustomersTickets>
      <Footer></Footer>
    </>
  );
}

export default App;
