import React, { useEffect, useState } from 'react'

function EffectComp() {
    const [value,setValue] = useState(0);
    
    
    useEffect(() => {
        document.title = "${value}";
    });



  return (
    <div>EffectComp</div>
  )
}

export default EffectComp