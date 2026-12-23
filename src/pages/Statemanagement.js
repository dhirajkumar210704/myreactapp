import React, { useState } from "react";

function Statemanagement() {
  const [stateval, statefun] = useState("kumar");
  const updatestatefun = (a) => {
    statefun(a.target.value);
  };
  return (
    <div>
      <input value={stateval} onInput={updatestatefun} />
    </div>
  );
}

export default Statemanagement;
