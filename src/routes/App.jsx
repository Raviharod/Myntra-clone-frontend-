import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import FetchItem from "../components/FetchItem";
import { useSelector } from "react-redux";
import LoadingSpinner from "../components/LoadingSpinner";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  console.log(fetchStatus);
  return (
    <>
      <Header />
      {fetchStatus.currentlyFetching ? <LoadingSpinner/> : <Outlet/>}
      <FetchItem></FetchItem>
      <Footer />
    </>
  );
}

export default App;
