//import "primereact/resources/themes/bootstrap4-light-blue/theme.css";  //theme
import "primereact/resources/themes/md-light-indigo/theme.css"; //theme
import "primereact/resources/primereact.min.css"; //core css
import "primeicons/primeicons.css"; //icons

import "./App.scss";
import RouterSection from "./routes/routes";
import LoadingSpinner from "./components/Spinner/Spinner";
import { Suspense } from "react";

import "./assets/style.scss";

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <RouterSection></RouterSection>
    </Suspense>
  );
}

export default App;
