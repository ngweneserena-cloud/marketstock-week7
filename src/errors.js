function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function notFound(message = 'Not found') {
  return httpError(404, message);
}

function badRequest(message = 'Bad request') {
  return httpError(400, message);
}

function conflict(message = 'Conflict') {
  return httpError(409, message);
}

module.exports = { httpError, notFound, badRequest, conflict };
