const { ObjectId } = require("mongodb");


const validateObjectId = (paramName = "id") => {

    return (req, res, next) => {

        const value = req.params[paramName];

        if (!ObjectId.isValid(value)) {

            return res.status(400).json({
                message: `Invalid ${paramName}`
            });

        }

        next();
    };

};


module.exports = validateObjectId;