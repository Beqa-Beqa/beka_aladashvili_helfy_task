// {
//     id: number,
//     title: string,
//     description: string,
//     completed: boolean,
//     createdAt: Date,
//     priority: 'low' | 'medium' | 'high'
// }

const parseIdParam = (req, res, next) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)) return res.status(400).json({message: "Invalid id provided!"});
    req.params.id = id;

    next();
}

const validateCreationData = (options={withId: false}) => (req, res, next) => {
    const {id, title, description, completed, createdAt, priority } = req.body;
    let error = false;

    if(options.withId && (!id || typeof id !== "number")) error = true;
    else if(!title || typeof title !== "string") error = true;
    else if (!description || typeof description !== "string") error = true;
    else if (typeof completed !== "boolean") error = true;
    else if (!["low", "medium", "high"].includes(priority)) error = true;

    if(error) return res.status(400).json({message: "Invalid data received!"});

    next();
}

module.exports = { validateCreationData, parseIdParam };