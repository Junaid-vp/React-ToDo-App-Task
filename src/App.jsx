import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import "./App.css";

function App() {
  const [tasks, setTask] = useState([]);
  const [newTask, SetNewTask] = useState("");

  function AddTask() {
    if (newTask.trim() !== "") {
      setTask((t) => [...t, newTask]);
      SetNewTask("");
    }
  }

  function DeleteTask(index) {
    const dltTask = [...tasks];
    dltTask.splice(index, 1);
    setTask(dltTask);
  }

  const [Darkmode, setTheme] = useState(false);

  const Style = {
    backgroundColor: Darkmode ? "black" : "white",
    color: Darkmode ? "white" : "black",
    minHeight: "100vh",
  };
  function Changetheme() {
    setTheme(!Darkmode);
  }
   const Style2 ={
    backgroundColor: Darkmode ? "white" : "black",
   color: Darkmode ? "black" : "white", 
  }
    const Style3 ={
    backgroundColor: Darkmode ? "black" : "white",
   color: Darkmode ? "white" : "black",
  }
  const Style4={
    color: Darkmode ? "black" : "white"
  }
  return (
    <div style={Style}>
      <Navbar   style={Style2}>
        <Container>
          <Navbar.Brand href="#home">
            <b style={Style4}>ToDo-App</b>
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">
              <b style={Style4}>Home</b>
            </Nav.Link>

            <Nav.Link href="#features">
              <b style={Style4}>Features</b>
            </Nav.Link>

            <Nav.Link href="#pricing">
              <Button
                variant="light"
                onClick={Changetheme}
                className="mode-btn border-dark"
              >
                {Darkmode ? "Light Mode" : "Dark mode "}
              </Button>{" "}
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <div className="Todo-body" style={Style2}>
        <InputGroup className="mb-3">
          <Form.Control
            aria-label="Default"
            aria-describedby="inputGroup-sizing-default"
            placeholder="Add a Task..."
            value={newTask}
            onChange={(e) => SetNewTask(e.target.value)}
            type="text"
            id="Input"
            className="rounded-1"
          />
          <Button
            variant="dark"
            onClick={AddTask}
            className="mx-1 border-white rounded-3 fw-bold"
            style={Style3}
id="btn-add"
          >
            Add
          </Button>
        </InputGroup>

        {tasks.map((title, index) => (
          <ListGroup.Item
            key={index}
            className="d-flex justify-content-between m-3"
            id="List"
          >
            {title}
            <Button variant="light" onClick={() => DeleteTask(index)} style={Style3}  className="btn-dlt">
              Delete
            </Button>
          </ListGroup.Item>
        ))}
      </div>
    </div>
  );
}

export default App;
