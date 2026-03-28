const Task = (content) => {
    const now = Date.now();

    return {
        id: crypto.randomUUID(),
        content: content,
        description: "",
        isDone: false,
        createdAt: now,
        modifiedAt: now 
    }
}

export default Task;