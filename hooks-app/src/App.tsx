import { useCallback, useMemo, useRef, useState } from "react"
import UseEffect from "./UseEffect"
import UseReducer from "./UseReducer"
import UseMemo from "./UseMemo"
import PureComponent01 from "./PureComponent01"
import PureComponent02 from "./PureComponent02"
import UseRef from "./UseRef"

function App() {
  const [show, setShow] = useState(false)
  const name = "Hiba"
  /*   const clickPureCommonnent02 = ()=>{
      console.log("clickPureCommonnent02 ")
    }   */

  /*   const clickPureCommonnent02 = useMemo(() => {
      return () => {
        console.log("clickPureCommonnent02 ")
      }
    }, []) */

  const clickPureCommonnent02 = useCallback(() => {
    console.log("clickPureCommonnent02 ")
  }, [])

  const inputRef = useRef<HTMLInputElement>(null)
  const componentRef = useRef(null)
  const clickInput = () => {
    console.log(inputRef.current?.value)
  }

  const showRefValue =()=>{
    console.log(componentRef.current?.getValue())
  }

  return (
    <>
      <h1>Hooks</h1>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
      {show &&
        <>
          <h2>Un truc</h2>
          <UseEffect />
        </>
      }
      <hr />
      <UseReducer />
      <hr />
      <UseMemo />
      <hr />
      <PureComponent01 name={name} />
      <hr />
      <PureComponent02 onClick={clickPureCommonnent02} />
      <hr />
      <input ref={inputRef} type="text" value="une valeur de l'input" />
      <button onClick={() => clickInput()}>click input</button>
      <hr/>
      <UseRef ref={componentRef}/>

      <button onClick={() => showRefValue()}>showRefValue</button>
    </>
  )
}

export default App
