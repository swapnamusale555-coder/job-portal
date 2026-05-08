import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddJob from "./pages/AddJob";
import EditJob from "./pages/EditJob";

import jobsData from "./data/jobsData";

function App() {

  const [jobs, setJobs] = useState(jobsData);

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              jobs={jobs}
              setJobs={setJobs}
            />
          }
        />

        <Route
          path="/add"
          element={
            <AddJob
              jobs={jobs}
              setJobs={setJobs}
            />
          }
        />

        <Route
          path="/edit/:id"
          element={
            <EditJob
              jobs={jobs}
              setJobs={setJobs}
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;