import React from 'react'
import ReactDOM from 'react-dom'
import AddTask from '../components/AddTask'

const AddPopUp = (props) => {
    let {close,setFun} = props;
  return ReactDOM.createPortal(
    <div className="popup">
        <AddTask close={close} setFun={setFun}/>
    </div>,document.getElementById("portal")
  ) 
}

export default AddPopUp