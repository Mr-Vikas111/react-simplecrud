import { Typography, Box, Grid, TextField, Button } from '@mui/material';

import { makeStyles } from '@mui/styles';
import { deepPurple, green } from '@mui/material/colors';

import { List } from "../student/List"

import axios from 'axios';
import { useState } from 'react';


const useStyle= makeStyles({
  headingColor:{
    backgroundColor:deepPurple[400],
    color:"white"
  },
  addStuColor: {
    backgroundColor: green[400],
    color: "white"
  },
})

export const Home = () => {
  const classes = useStyle();
  const [student, setStudent] = useState({
    stuname: "",
    email: "",
  });

  const [status,setStatus] = useState(false);


  function onTextFieldChange(e){
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    })
   
  }

  async function onFormSubmit(e){
    e.preventDefault();
    try{    
      await axios.post("http://localhost:3333/students",student)
      setStatus(true)

    } catch (error){
      console.log("something went wrong");
    }
  }

  // set home to call default all student list
  if (status){
    return <Home/>
  }

  return (
    <>
    <Box textAlign="center" className= {classes.headingColor} p={2} mb={2}>
      <Typography variant='h3'> React CRUD with API Call</Typography>
    </Box>
    <Grid container justifyContent="center" spacing={2}>
      <Grid item xs={12} size={6}>
      <Box textAlign="center" p={2} className={classes.addStuColor} mb={2}>
        <Typography variant="h4">Add Student</Typography>
      </Box>
      <form noValidate>
        <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField autoComplete="stuname" name="stuname" variant="outlined" required fullWidth id="stuname" label="Name"
          onChange={e => onTextFieldChange(e)}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField autoComplete="email" name="email" variant="outlined" required fullWidth id="email" label="Email Address"
          onChange={e => onTextFieldChange(e)} />
        </Grid>
        </Grid>
        <Box m={3}>
        <Button type="submit" variant="contained" color="primary" fullWidth onClick={e=>onFormSubmit(e)}>Add</Button>
        </Box>
      </form>
        
      </Grid>


      <Grid item xs={12} size={6}>
       <List/>
      </Grid>
    </Grid>


    </>
  )
}
