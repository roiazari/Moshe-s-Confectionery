import React from 'react'
const Btn = (props) => {
  return (
    <button  onClick={props.func} className={props.isClicked?`btn btn-danger`:`btn btn-light`}>{props.number}</button>
  )
}
export default Btn
