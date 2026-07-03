export const errorHandler = (err, _req, res, _next) => {
  if (err.name === "ZodError") {
    const formatted = err.errors.map((e) => `${e.path.join(".")}: ${e.message}`);
    return res.status(400).json({ error: "Validation error", details: formatted });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({ error: `${field} already exists` });
  }

  const status = err.status || 500;
  const message = err.message || "Internal server error";
  res.status(status).json({ error: message });
};
