function Modal({ isOpen, onClose, product }) {
  if (!isOpen || !product) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-info">
          <h2>{product.name}</h2>
          <p>{product.price}</p>
        </div>
        <p>{product.info}</p>

        <div className="modal-button">
          <button className="black" onClick={onClose}>Close</button>
          <button className="black">Confirm Purchase</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
