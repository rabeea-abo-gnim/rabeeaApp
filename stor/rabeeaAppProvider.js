import React, { useState } from "react";
import rabeeaAppContext from './rabeeaAppContex'
const rabeeaAppProvider = (props) => {

    const [scree1_c, setScreen1_c] = useState(0)
    const [scree2_c, setScreen2_c] = useState(0)

    const providerValue = {
        scree1_c,
        setScreen1_c,
        scree2_c,
        setScreen2_c
    }

    return (
        <rabeeaAppContext.Provider value={providerValue}>
            {props.children}
        </rabeeaAppContext.Provider>
    )

}

export default rabeeaAppProvider;
