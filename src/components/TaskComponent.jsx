import { useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";
import "./TaskComponent.css";

const TaskComponent = (props) => {
    const [task, setTask] = useState(props.task);
    const [show, setShow] = useState(false); //czy modal widoczny
    const [editTask, setEditTask] = useState({ 
        content: task.content, 
        description: task.description 
    });

    const handleClose = () => setShow(false);
    const handleShow = () => {
        setEditTask({ content: task.content, description: task.description });
        setShow(true);
    };

    const handleSave = () => {
        const now = new Date();
        const dateString = now.toLocaleString("pl-PL"); //format day-mon-year hour:minute:second

        const updatedTask = {
            ...task,
            content: editTask.content,
            description: editTask.description,
            lastModified: dateString //auto data modyfikacji
        };

        setTask(updatedTask);
        handleClose();
    };

    //czy skonczone
    const toggleDone = () => {
        setTask({ ...task, isDone: !task.isDone });
    };

    return (
        <div className="taskContent-container">
            <div className="task-texts">
                <p className="task-content" onClick={handleShow}>{task.content}</p> {/* klikniecie w tresc otwiera modal */}
                <p className="task-description">
                    {task.description && task.description != "" ? task.description : "Brak opisu zadania"}
                </p>
                {task.lastModified && (
                    <small className="text-muted">Ostatnia zmiana: {task.lastModified}</small>
                )}
            </div>

            <div>
                <p className="task-status">{task.isDone ? "ZAKOŃCZONY" : "ROZPOCZĘTY"}</p>
            </div>

            <div className="task-buttons">
                {/* czy skonczone */}
                <Button variant="primary" onClick={toggleDone}>
                    <i className="bi bi-check-circle"></i>
                </Button>

                {/* EDYTUJ (otwiera okno) */}
                <Button variant="warning" onClick={handleShow}>
                    <i className="bi bi-pencil"></i>
                </Button>

                {/* USUŃ */}
                <Button variant="danger" onClick={() => alert("Funkcja usuwania")}>
                    <i className="bi bi-trash"></i>
                </Button>
            </div>

            {/* popup do edytowania */}
            
            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Edytuj zadanie</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Treść zadania</Form.Label>
                            <Form.Control
                                type="text"
                                value={editTask.content}
                                onChange={(e) => setEditTask({ ...editTask, content: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Opis zadania</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={4}
                                value={editTask.description}
                                onChange={(e) => setEditTask({ ...editTask, description: e.target.value })}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Anuluj
                    </Button>
                    <Button variant="primary" onClick={handleSave}>
                        Zapisz zmiany
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
};

export default TaskComponent;