import React, { useState } from 'react';

const Counter = () => {
      
   const  [incrementCounter, setIncrement]=useState(0)
    
     const handle=()=>{
          setIncrement(incrementCounter+1);
          
     }

     const decrementhandle=()=>{
            setIncrement(incrementCounter-1);
     }

      const resethandle=()=>{
            setIncrement(0);
      }

    return (
        <div className='flex justify-center items-center mt-[100px]'>
            <div className='w-[500px] h-[500px] flex flex-col gap-4 justify-center items-center bg-gray-300 rounded-2xl shadow-2xl'>
                <div className='text-3xl font-black font-bold text-yellow-500'> Simple Count</div>
                <div className='text-4xl text-green-500 font-bold'> {incrementCounter}</div>
                <div className='flex  gap-10'>
                    <button
                            onClick={()=>decrementhandle()}
                             className='text-3xl border-2 p-3 hover:bg-red-400 rounded-2xl font-bold hover:text-white'>-</button>
                    <button 
                            onClick={()=>resethandle()}
                              className='text-3xl text-white font-bold border-2 hover:text-blue-300 hover:bg-green-500 rounded-2xl p-3'>Reset</button>
                    <button
                       onClick={()=>handle()}
                    className='text-3xl border-2 p-3 hover:bg-red-400 rounded-2xl font-bold hover:text-white'>+</button>
                </div>
            </div>
        </div>
    );
};

export default Counter;