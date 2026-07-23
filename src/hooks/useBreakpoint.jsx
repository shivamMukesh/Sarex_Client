import React, { useState, useEffect } from 'react'

function useBreakpoint() {
    const [ width, setWidth ] = useState(window.innerWidth);

    useEffect(()=>{
        const handleResize = ()=> setWidth(window.innerWidth);
        window.addEventListener('resize', handleResize)
        return ()=>window.removeEventListener('resize', handleResize);
    },[])

    return {
        width,
        mobile: width < 768,
        tablet: width >= 768 && width < 1024,
        desktop: width >= 1024
    };
}

export default useBreakpoint
