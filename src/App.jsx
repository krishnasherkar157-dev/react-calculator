import { useState } from "react";
import Display from "./component/Display";
import ButtonsContainer from "./component/ButtonsContainer";
import styles from "./App.module.css";

function App() {
  const [calVal, setCalVal] = useState("");
  const onButtonClick = (buttontext) => {
    if(buttontext === "c"){
      setCalVal("");
    }else if(buttontext === "="){
      const result = eval(calVal);
      setCalVal(result);
    }else{
      const newDisplayValue = calVal + buttontext;
      setCalVal(newDisplayValue);
    }
  };

  

  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal}></Display>
      <ButtonsContainer onButtonClick={onButtonClick}></ButtonsContainer>
    </div>
  );
}

export default App;