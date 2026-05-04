import { createContext, useEffect, useState } from "react";

const ViewportContext = createContext({});

const ViewportContextProvider = ({ children }) => {
    const [viewport, setViewport] = useState({ 
        width: window.innerWidth, 
        height: window.innerHeight 
    });

    useEffect(() => {
        const resizeListener = () => {
            setViewport({
                width: window.innerWidth,
                height: window.innerHeight
            });
        }
        window.addEventListener("resize", resizeListener);
        return () => {
            window.removeEventListener("resize", resizeListener);
        }
    }, []);

    return <ViewportContext.Provider value={viewport}>
        {children}
    </ViewportContext.Provider>
}

export default { 
    Provider: ViewportContextProvider,
    Context: ViewportContext
}