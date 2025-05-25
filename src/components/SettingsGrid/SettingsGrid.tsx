import TotalWorkingDays from '../TotalWorkingDays/TotalWorkingDays';
import TotalDevDays from '../TotalDevDays/TotalDevDays';
import ValidationError from '../ValidationError/ValidationError';
import './SettingsGrid.scss';

type Props = {
  totalWorkingDays: number;
  totalDevDays: number;
  setTotalWorkingDays: (value: number) => void;
  setTotalDevDays: (value: number) => void;
};

export default function SettingsGrid({
  totalWorkingDays,
  totalDevDays,
  setTotalWorkingDays,
  setTotalDevDays,
}: Props) {
  return (
    <div className="settings-grid">
      <TotalWorkingDays value={totalWorkingDays} onChange={setTotalWorkingDays} />
      <TotalDevDays
        value={totalDevDays}
        onChange={setTotalDevDays}
        isDisabled={totalWorkingDays === 0}
      />
      {totalDevDays > totalWorkingDays && <ValidationError />}
    </div>
  );
}
