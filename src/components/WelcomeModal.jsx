import Modal from './Modal.jsx';
export default function WelcomeModal({ name, onClose }) {
  return (
    <Modal title="Welcome" onClose={onClose}>
      <h2>Welcome, {name.split(' ')[0]}</h2>
      <p>Your feed is sorted by how many interests you share. Like a profile to save it, pass to hide it, and use the ⋯ menu on any card to report or block someone.</p>
      <button className="btn btn-red" onClick={onClose}>Start exploring</button>
    </Modal>
  );
}
