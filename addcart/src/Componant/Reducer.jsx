import { useReducer } from 'react'
import questions from '../data/question';

  const questionList = questions;
  console.log(questionList)

const QuizReducer = (state,action) => {

  switch (action.type) {

    case "ANSWER_QUESTION":

      const isCorrect = action.payload === questionList[state.currentQuestion].answer;
      console.log(isCorrect)

      return{
        ...state,
            score:isCorrect ? state.score + 1 : state.score,
            currentQuestion:state.currentQuestion + 1,
            isFinished:state.currentQuestion + 1 >= questionList.length, }

    case "RESET":return{
        currentQuestion:0, score:0,isFinished:false, }

    default:state; }}

export const Reducer = () => {

  const [state,dispatch] = useReducer(QuizReducer,{
    currentQuestion:0,
    score:0,
    isFinished:false,});

  if(state.isFinished) {
    return(
      <div className="containerFinish">
        <h1>Quiz Finished</h1> <p> Score : {state.score} / {questionList.length}</p>
        <button onClick={()=>dispatch ({type:"RESET"})}>Reset Quiz</button> 
        </div>)}

  const currentquiz =questionList[state.currentQuestion];

  console.log(currentquiz)

  return ( 
  <>
  <div className="main">
    <div className="container">
        <h2>Question {state.currentQuestion + 1} / {questionList.length}</h2>
        <p>{`${state.currentQuestion + 1 } :)`}   {currentquiz.question}</p> 
        </div>
      <div className="option">{
          currentquiz.options.map((option,index)=>(
            <button key={index} onClick={()=> dispatch({type:"ANSWER_QUESTION",payload:option})}>{option}</button> ))}
      </div>
  </div>
  </>
       )}
