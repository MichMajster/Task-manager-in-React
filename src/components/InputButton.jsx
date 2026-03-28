import { useState } from "react";
import "./InputButton.css";

import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";

const InputButton = (props) => {

    const [content, setContent] = useState("");

    const addTask = () => {
        props.add(content);
    }

    const update = (data) => {
        setContent(data);
    }
    return(
        <div className="inputButton-container">
            <Form.Control type="text" placeholder="Co masz do zrobienia?"  onChange={ e => update(e.target.value) } />
            <Button variant="primary" onClick={addTask}>Dodaj</Button>
        </div>
    )
};

export default InputButton;