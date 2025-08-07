import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addData } from '../features/survey/surveySlice';

const SurveyModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    nama: '',
    umur: '',
    merokok: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addData(formData));
    onClose();
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nama" value={formData.nama} onChange={(e) => setFormData({ ...formData, nama: e.target.value })} required />
        <input type="number" placeholder="Umur" value={formData.umur} onChange={(e) => setFormData({ ...formData, umur: e.target.value })} required />
        <label>
          Merokok:
          <input type="checkbox" checked={formData.merokok} onChange={(e) => setFormData({ ...formData, merokok: e.target.checked })} />
        </label>
        <button type="submit">Simpan</button>
        <button type="button" onClick={onClose}>
          Batal
        </button>
      </form>
    </div>
  );
};

export default SurveyModal;
