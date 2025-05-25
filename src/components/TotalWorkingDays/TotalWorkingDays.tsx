import './TotalWorkingDays.scss'

type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function TotalWorkingDays({ value, onChange }: Props) {
  return (
    <div className="input-group">
      <label>Total Working Days in Sprint</label>
      <input
        type="number"
        min="0"
        max="100"
        value={value}
        className={value === 0 ? 'zero' : ''}
        onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
        onKeyDown={(e) => e.preventDefault()}
      />
    </div>
  );
}
