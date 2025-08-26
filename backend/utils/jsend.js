export const success = (res, data, message = null, statusCode = 200) => {
  return res.status(statusCode).json({
    status: 'success',
    data,
    ...(message && { message }),
  });
};

export const fail = (res, data, statusCode = 400) => {
  return res.status(statusCode).json({
    status: 'fail',
    data,
  });
};

export const error = (
  res,
  message = 'Internal server error',
  data = null,
  statusCode = 500
) => {
  return res.status(statusCode).json({
    status: 'error',
    message,
    ...(data && { data }),
  });
};
