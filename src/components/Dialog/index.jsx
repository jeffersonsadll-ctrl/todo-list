import React from 'react';
import './dialog.style.css';

function Dialog(){

  const dialogRef = React.useRef();

  function closeDialog() {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
  }

  function openDialog() {
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
  }

  return (
    <React.Fragment>
      <dialog ref={dialogRef}>
        <button onClick={closeDialog}>Close</button>
        <p>this is a dialog</p>
      </dialog>
      <button onClick={openDialog}>show the dialog</button>
    </React.Fragment>
  )

}

export default Dialog;