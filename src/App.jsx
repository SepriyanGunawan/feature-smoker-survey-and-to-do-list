import { useState } from 'react';
import SurveyModal from './components/SurveyModal';
import SurveyTable from './components/SurveyTable';

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h1>Form Survey Perokok</h1>
      <button onClick={() => setShowModal(true)}>Tambah Data</button>
      {showModal && <SurveyModal onClose={() => setShowModal(false)} />}
      <SurveyTable />
    </div>
  );
}

export default App;
