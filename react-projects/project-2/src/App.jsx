import { useState } from "react";
import "./App.css";
import Sec1 from "./Components/Sec1";
import Sec2 from "./Components/Sec2";

function App() {
  const [firstName, setFirstName] = useState(true);
  const [lastName, setLastName] = useState(true);
  const [email, setEmail] = useState(true);
  const [password, setPassword] = useState(true);

  return (
    <>
      <Sec1 />
      <Sec2
        firstName={firstName}
        setFirstName={setFirstName}
        lastName={lastName}
        setLastName={setLastName}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
      />
    </>
  );
}

export default App;
