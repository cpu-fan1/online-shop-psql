class ApiError extends Error {
  constructor(status, message) {
    super();
    this.status = status;
    this.message = message;
  }

  // статические - функции которые можно вызывать не создавая экземпляр класса, можно обращаться напрямую к классу и вызывать функцию
  static badRequest(message) {
    return new ApiError(404, message);
  }

  static iternal(message) {
    return new ApiError(500, message);
  }

  static forbidden(message) {
    return new ApiError(403, message);
  }
}

module.exports = ApiError;
