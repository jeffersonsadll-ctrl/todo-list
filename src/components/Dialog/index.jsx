import React, { useEffect } from 'react';
import './dialog.style.css';
import { IconClose } from '../icons';

function Dialog({ isOpen, onClose, children }){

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
        <div className="close-btn-wrapper">
          
          <button
            className="close-btn"
            type="button"
            onClick={onClose}
            aria-label="Fechar"
          >
            <IconClose />
          </button>
        </div>

        {children}

      </dialog>
    </React.Fragment>
  )

}

export default Dialog;