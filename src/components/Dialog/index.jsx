import React, { useEffect } from 'react';
import './dialog.style.css';

function Dialog({ isOpen, onClose }){

  const dialogRef = React.useRef();

  useEffect(() => {
    if(isOpen) {
      openDialog();
    } else {
      closeDialog();
    }
  }, [isOpen, onClose]);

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
        <button onClick={onClose}>Close</button>
        <p>this is a dialog</p>
      </dialog>
    </React.Fragment>
  )

}

export default Dialog;