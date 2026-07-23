import React, { useEffect, useCallback } from 'react'; 


// ...existing code...
// Simple, accessible error component
// Props:
//  - message: string | null
//  - onClose: optional function to clear message
//  - type: 'error' | 'info' (for styling)
//  - autoHideDuration: number in ms (0 disables auto-hide)

function Error({message, onClose, type = 'error', autoHideDuration = 3000}) {
    // useEffect(()=>{
    //     if(!message) return;
    // },[message])
    return (
        <div role="alert" className={`flex items-start gap-3 p-3 rounded-md text-sm bg-red-50 border border-red-200 text-red-800`}>
            <div className="flex-1">{message}</div>
            {/* {onClose && (
                <button aria-label="Dismiss" onClick={handleClose} className="ml-2 px-2 py-1 rounded hover:bg-gray-100">
                    ×
                </button>
            )} */}
        </div>
    )
}

export default Error
