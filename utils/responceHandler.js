export const successResponse = (res, status, message, data=[]) => {
    res.status(status).send({
        status: true,
        message: message,
        data: data,
    });
};

export const errorResponse = (res, status, message) => {
    res.status(status).send({
        status: false,
        message: message,
    });
};