import { useSelector, useDispatch } from 'react-redux';
import { removeData } from '../features/survey/surveySlice';

const SurveyTable = () => {
  const data = useSelector((state) => state.survey.data);
  const dispatch = useDispatch();

  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Nama</th>
          <th>Umur</th>
          <th>Merokok</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, i) => (
          <tr key={i}>
            <td>{item.nama}</td>
            <td>{item.umur}</td>
            <td>{item.merokok ? 'Ya' : 'Tidak'}</td>
            <td>
              <button onClick={() => dispatch(removeData(i))}>Hapus</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SurveyTable;
