import React, { useEffect } from 'react';
import './dialog.style.css';
import { IconClose } from '../icons';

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
        <input
          className="item-input"
          type="text"
          placeholder="Digite o item que deseja adicionar"
          aria-label="Digite o item que deseja adicionar"
        />
        <button className="save-btn" type="button">
          Salvar item
        </button>
      </dialog>
    </React.Fragment>
  )

}

export default Dialog;