import { useState } from "react";
import "./DevDaysCalculator.scss";
import CalculatorHeader from "./CalculatorHeader/CalculatorHeader";

export default function DevDaysCalculator() {
  const [totalWorkingDays, setTotalWorkingDays] = useState(9);
  const [totalDevDays, setTotalDevDays] = useState(5);
  const [members, setMembers] = useState(
    Array.from({ length: 3 }, () => ({ name: "", workingDays: 0 }))
  );

  // Function to update a member's name or working days
  const updateMember = (index: number, field: string, value: string | number) => {
    const updated = [...members];
    updated[index] = {
      ...updated[index],
      [field]: field === "workingDays"
        ? Math.min(100, Math.max(0, Number(value)))
        : value,
    };
    setMembers(updated);
  };

  // Function to update a new member and ensure working days do not exceed total working days
  //   const updateMember = (
  //   index: number,
  //   field: "name" | "workingDays",
  //   value: string | number
  // ) => {
  //   const updated = [...members];
  //   if (field === "workingDays") {
  //     const parsed = Math.max(0, Number(value));
  //     updated[index].workingDays = Math.min(parsed, totalWorkingDays);
  //   } else {
  //     updated[index].name = value as string;
  //   }
  //   setMembers(updated);
  // };

  // Function to add a new member
  const addMember = () => {
    setMembers([...members, { name: "", workingDays: 0 }]);
  };

  // Function to remove the last member, ensuring at least 3 members remain
  const removeMember = () => {
    if (members.length > 3) {
      setMembers(members.slice(0, -1));
    }
  };

  // Function to calculate Dev Days based on working days and total working days
  const calculateDevDays = (workingDays: number) => {
    if (totalWorkingDays === 0 || totalDevDays > totalWorkingDays) return "0.0";
    return ((workingDays / totalWorkingDays) * totalDevDays).toFixed(1);
  };
  
  // const calculateDevDays = (workingDays: number) => {
  //   if (totalWorkingDays === 0) return "0.0";
  //   return ((workingDays / totalWorkingDays) * totalDevDays).toFixed(1);
  // };

  // Calculate total Dev Days based on all members' working days
  const total = (totalWorkingDays === 0 || totalDevDays > totalWorkingDays)
    ? 0
    : members.reduce(
        (sum, member) =>
          sum + (member.workingDays / totalWorkingDays) * totalDevDays,
        0
      );

  return (
    <div className="calculator-wrapper">
      <div className="calculator-container">

        <CalculatorHeader />

        <div className="settings-grid">
          {/* Component "TotalWorkingDays" */}
          <div className="input-group">
            <label>Total Working Days in Sprint</label>
            <input
              type="number"
              min="0"
              max="100"
              value={totalWorkingDays}
              className={totalWorkingDays === 0 ? "zero" : ""}
              onChange={(e) => setTotalWorkingDays(Math.max(0, Number(e.target.value)))}
              onKeyDown={(e) => e.preventDefault()}
            />
          </div>

          {/* Component "TotalDevDays" */}
          <div className="input-group">
            <label>Total Dev Days per 1 Developer</label>
            <input
              type="number"
              min="0"
              max="100"
              value={totalDevDays}
              className={totalWorkingDays === 0 ? "zero" : ""}
              onChange={(e) =>
                setTotalDevDays(Math.min(100, Math.max(0, Number(e.target.value))))
              }
              //onKeyDown={(e) => e.preventDefault()}
            />
          </div>

          {/* Component "ValidationError" */}
          {totalDevDays > totalWorkingDays && (
            <div className="alert-warning">
              <span className="circle-icon">!</span>
              Total Working Days should be equal to or more than Total Dev Days per 1 Developer
            </div>
          )}
        </div>

        <div className="members-grid">

          {/* Component "FieldNames" */}
          <div className="grid-header">Name</div>
          <div className="grid-header">Working Days</div>
          <div className="grid-header">Dev Days</div>

          {members.map((member, index) => (
            <>

              {/* Component "MemberName" */}
              <input
                key={`name-${index}`}
                type="text"
                // placeholder="Name"
                value={member.name}
                onChange={(e) => updateMember(index, "name", e.target.value)}
              />

              {/* Component "MembersWorkingDays" */}
              <input
                key={`wd-${index}`}
                type="number"
                min="0"
                max="100"
                value={member.workingDays}
                className={member.workingDays === 0 ? "zero" : ""}
                onChange={(e) =>
                  updateMember(index, "workingDays", e.target.value)
                }
                //onKeyDown={(e) => e.preventDefault()}
              />

              {/* Component "MembersDevDays" */}
              <div className={`readonly-cell ${calculateDevDays(member.workingDays) === "0.0" ? "zero" : ""}`}>
                {calculateDevDays(member.workingDays)}
              </div>
            </>
          ))}
        </div>

        <div className="bottom-row">
          <div className="buttons">

            {/* Component "ResetButton" */}
            <button
              className="reset-btn"
              onClick={() => {
                setTotalWorkingDays(9);
                setTotalDevDays(5);
                setMembers(
                  Array.from({ length: 3 }, () => ({ name: "", workingDays: 0 }))
                );
              }}
            >
              ×
            </button>

            {/* Component "AddButton" */}
            <button className="add-btn" onClick={addMember}>+</button>

            {/* Component "RemoveButton" */}
            {members.length > 3 && (
              <button className="remove-btn" onClick={removeMember}>−</button>
            )}
          </div>

          {/* Component "TotalDevDays" */}
          <div className={`total-dev ${total > 0 ? 'active' : ''}`}>
            <strong>Total Dev Days:</strong>{" "}
            <span>
              {(totalWorkingDays === 0 || totalDevDays > totalWorkingDays)
                ? "0.0"
                : members
                    .reduce(
                      (sum, member) =>
                        sum + (member.workingDays / totalWorkingDays) * totalDevDays,
                      0
                    )
                    .toFixed(1)}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
