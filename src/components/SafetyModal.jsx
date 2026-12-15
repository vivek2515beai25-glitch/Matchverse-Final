import { useState } from 'react';
import { useDispatch } from 'react-redux';
import Modal from './Modal.jsx';
import FormInput from './FormInput.jsx';
import { blockUser, reportUser } from '../store/matchesSlice.js';
import { REPORT_REASONS, validators } from '../utils/validation.js';
import { useToast } from '../context/ToastContext.jsx';

// mode = 'report' | 'block'
export default function SafetyModal({ mode, profile, onClose }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [alsoBlock, setAlsoBlock] = useState(true);
  const [touched, setTouched] = useState(false);
  const detailsErr = validators.reportDetails(details);

  const submitReport = (e) => {
    e.preventDefault(); setTouched(true);
    if (!reason || detailsErr) return;
    dispatch(reportUser({ profileId: profile.id, name: profile.name, reason, details: details.trim(), alsoBlock }));
    toast(alsoBlock ? `Reported and blocked ${profile.name}` : `Reported ${profile.name}`);
    onClose();
  };
  const confirmBlock = () => { dispatch(blockUser(profile.id)); toast(`Blocked ${profile.name}. You can undo this in My profile.`); onClose(); };

  if (mode === 'block') {
    return (
      <Modal title={`Block ${profile.name}`} onClose={onClose}>
        <h2>Block {profile.name}?</h2>
        <p>They will disappear from your feed and your likes. You can unblock them any time from My profile.</p>
        <div className="row-end"><button className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-red" onClick={confirmBlock}>Block</button></div>
      </Modal>
    );
  }
  return (
    <Modal title={`Report ${profile.name}`} onClose={onClose}>
      <h2>Report {profile.name}</h2>
      <form onSubmit={submitReport} noValidate>
        <fieldset className="radios"><legend>What is the problem?</legend>
          {REPORT_REASONS.map((r) => (
            <label key={r}><input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} /> {r}</label>
          ))}
          {touched && !reason && <small className="err" role="alert">Choose a reason</small>}
        </fieldset>
        <FormInput as="textarea" rows="3" label="Details (optional)" name="details" value={details} onChange={(e) => setDetails(e.target.value)} error={touched ? detailsErr : ''} maxLength={320} />
        <label className="check"><input type="checkbox" checked={alsoBlock} onChange={(e) => setAlsoBlock(e.target.checked)} /> Also block this person</label>
        <div className="row-end"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-red">Send report</button></div>
      </form>
    </Modal>
  );
}
