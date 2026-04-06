import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle, FiX } from 'react-icons/fi';
import './ConfirmModal.css';

const ConfirmModal = ({ isOpen, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel, danger = false }) => {
  const modalRoot = document.getElementById('modal-root');

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={e => e.stopPropagation()}
          >
            <button className="modal-close-btn" onClick={onCancel}><FiX size={18} /></button>

            <div className={`modal-icon-wrap ${danger ? 'danger' : ''}`}>
              <FiAlertTriangle size={28} />
            </div>

            <h2 className="modal-title">{title}</h2>
            <p className="modal-message">{message}</p>

            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={onCancel}>{cancelLabel}</button>
              <button className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`} onClick={onConfirm}>{confirmLabel}</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return modalRoot ? createPortal(modalContent, modalRoot) : null;
};

export default ConfirmModal;
