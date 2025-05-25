import './TotalDevDays.scss'

type Props = {
  value: number;
  onChange: (value: number) => void;
  isDisabled: boolean;
};

export default function TotalDevDays({ value, onChange, isDisabled }: Props) {
  return (
    <div className="input-group">
      <label>Total Dev Days per 1 Developer</label>
      <input
        type="number"
        min="0"
        max="100"
        value={value}
        className={isDisabled ? 'zero' : ''}
        onChange={(e) => onChange(Math.min(100, Math.max(0, Number(e.target.value))))}
      />
    </div>
  );
}
