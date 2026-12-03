const response = require('../utils/response')

module.exports = (err, req, res, next) => {
    console.error(err);
    response.error(res, 'Internal server error !!', 500)
};