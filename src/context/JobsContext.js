import React, { createContext, useReducer, useEffect } from "react"; 
import { v4 as uuidv4 } from "uuid"; 
const STORAGE_KEY = "job-tracker-jobs-v1"; 
const JobsContext = createContext(); 
const initialState = { jobs: [] }; 
function reducer(state, action) { 
  switch (action.type) { 
    case "init": 
    return { ...state, jobs: action.payload || [] }; 
    case "add": 
    return { ...state, jobs: [action.payload, ...state.jobs] }; 
    case "update": 
    return { 
      ...state,
       jobs: state.jobs.map((j) => 
        (j.id === action.payload.id ? action.payload : j)
      ) 
    }; 
    case "delete": 
    return { ...state, jobs: state.jobs.filter((j) => j.id !== action.payload) }; 
    case "set": 
    return { ...state, jobs: action.payload }; 
    default: 
    return state; } 
  } 
  export function JobsProvider({ children }) { 
    const [state, dispatch] = useReducer(reducer, initialState); 
    useEffect(() => { 
      try { 
        const raw = localStorage.getItem(STORAGE_KEY); 
        const parsed = raw ? JSON.parse(raw) : []; 
        dispatch({ type: "init", payload: parsed }); 
      } 
      catch (e) { 
        console.error("Failed to parse jobs from localStorage", e); } }, []); 
        useEffect(() => { 
          try { 
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.jobs)); 
          } 
          catch (e) {
            console.error("Failed to save jobs to localStorage", e); } }, [state.jobs]); 
            function addJob(job) { const newJob = { ...job, id: uuidv4(), 
            createdAt: new Date().toISOString() }; 
            dispatch({ type: "add", payload: newJob }); return newJob; 
          } 
          function updateJob(job) { 
            dispatch({ type: "update", payload: job });
           } 
           function deleteJob(id) { 
            dispatch({ type: "delete", payload: id });
           } function setJobs(jobs) { dispatch({ type: "set", payload: jobs });
        } 
           return ( 
           <JobsContext.Provider value={{ jobs: state.jobs, addJob, updateJob, deleteJob, setJobs }}> {children} </JobsContext.Provider> );
           } 
           export default JobsContext;