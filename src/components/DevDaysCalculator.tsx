import { useState } from "react";
import "./DevDaysCalculator.scss"; // 👈 make sure this import exists

export default function DevDaysCalculator() {
  const [totalWorkingDays, setTotalWorkingDays] = useState(9);
  const [totalDevDays, setTotalDevDays] = useState(5);

  const [members, setMembers] = useState(
    Array.from({ length: 4 }, () => ({ name: "", workingDays: 0 }))
  );

  const updateMember = (index: number, field: string, value: string | number) => {
    const updated = [...members];
    updated[index] = {
      ...updated[index],
      [field]: field === "workingDays" ? Number(value) : value,
    };
    setMembers(updated);
  };

  const addMember = () => {
    setMembers([...members, { name: "", workingDays: 0 }]);
  };

  const calculateDevDays = (workingDays: number) =>
    ((workingDays / totalWorkingDays) * totalDevDays).toFixed(2);

  return (
    <div className="calculator-wrapper">
      <div className="calculator-container">
        <h1 className="calculator-title">Dev Days Calculator</h1>

        {/* Sprint Capacity Section */}
        <div className="capacity-section">
          <div className="input-group">
            <label>Total Working Days (per sprint per 1 dev)</label>
            <input
              type="number"
              value={totalWorkingDays}
              onChange={(e) => setTotalWorkingDays(Number(e.target.value))}
            />
          </div>
          <div className="input-group">
            <label>Total Dev Days (per sprint per 1 dev)</label>
            <input
              type="number"
              value={totalDevDays}
              onChange={(e) => setTotalDevDays(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Team Members Section */}
        <div className="members-section">
          <h2>Team Members</h2>

          {members.map((member, index) => (
            <div key={index} className="member-card">
              <div className="member-inputs">
                <div className="input-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={member.name}
                    onChange={(e) => updateMember(index, "name", e.target.value)}
                    placeholder="Name"
                  />
                </div>
                <div className="input-group">
                  <label>Working Days</label>
                  <input
                    type="number"
                    value={member.workingDays}
                    onChange={(e) =>
                      updateMember(index, "workingDays", e.target.value)
                    }
                    placeholder="e.g. 7"
                  />
                </div>
                <div className="input-group readonly">
                  <label>Dev Days</label>
                  <div>{calculateDevDays(member.workingDays)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="add-row">
          <button onClick={addMember}>➕ Add Row</button>
        </div>

        <div className="total-dev">
          Total Dev Days:{" "}
          <span>{members
            .reduce(
              (sum, member) =>
                sum + (member.workingDays / totalWorkingDays) * totalDevDays,
              0
            )
            .toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
