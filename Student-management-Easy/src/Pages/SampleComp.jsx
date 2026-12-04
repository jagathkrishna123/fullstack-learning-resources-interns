import React, { useState } from 'react'

const SampleComp = () => {
    const [type, setType] = useState("income")
  return (
    <div>
        <select onChange={(e) => setType(e.target.value)} value={type}>
            <option value="income">INCOME</option>
            <option value="expense">EXPENSE</option>
        </select>

        <p>{type}</p>
        
    </div>
  )
}

export default SampleComp