import {Routes, Route } from "react-router";
import Registration from "./components/Registration/Registration";


function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<MainPage/>}> */}
      <Route path="/" element={<Registration />} />
      {/* <Route path="/login" element={<Login />} /> */}
    </Routes>
  );
}

export default App;
