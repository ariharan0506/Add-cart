import React from 'react'
import { useReducer } from 'react'
import { ScoreBoard } from './ScoreBoard';

    const initialValue = {
        name:"",
        age:"",
        studentDetails:[],
    }

function reducerFunction  (state,action) {
    switch(action.type){
        case "SET_NAME":
            return {...state,name:action.payload};
        case "SET_AGE":
            return {...state,age:action.payload};
        case "ADD_STUDENTS":
            return {...state,studentDetails:[...state.studentDetails,action.payload],
                name:"",
                age:""
            };
        case "REMOVE_STUDENT":
            return {...state,studentDetails:state.studentDetails.filter((s)=>s.id !== action.payload)};
        default :
        return state;
    }
}

export const Students = () => {

     const [state,dispatch] =useReducer(reducerFunction,initialValue)



     function handleSubmit (e) {
        e.preventDefault();
     if(!state.name || !state.age)
        return;
    const newStudents = {
        id:Date.now(), name:state.name, age:state.age
     };

     dispatch({type:"ADD_STUDENTS", payload:newStudents})
     
     }

  return (
    <>
    <div className='container'>
       <form action="" onSubmit={handleSubmit}>

        <h2>Student Details</h2>  
        <input
           type="text" 
           value={state.name}
           placeholder='Enter your name' 
           onChange={(e)=>dispatch({type:"SET_NAME", payload : e.target.value})
        } />

        <input
          type="text" 
          value={state.age} 
          placeholder='Enter your Age' 
          onChange={(e)=>dispatch({type:"SET_AGE",payload: e.target.value})}
          />

        <button >Add Student</button>
       </form>

        <div className="studentDetailsInfo">
            <ul>
                
                {
                    state.studentDetails.map((student)=>(
                        <li key={student.id}><span>{student.name} - {student.age} years old</span>
                        <button onClick={(e)=>dispatch({type:"REMOVE_STUDENT",payload:student.id})}>Delete</button>
                        </li>
                    ))
                }
            
            </ul>
        </div>
    </div>
    <ScoreBoard/>

   </>
  )
}
