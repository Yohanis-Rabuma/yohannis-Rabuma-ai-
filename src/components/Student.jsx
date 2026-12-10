
import { memo } from "react";

function Student({ name }) {
  console.log("Student rendered");

  return (
    <div>
      <h3>{name}</h3>
    </div>
  );
}

export default memo(Student);
