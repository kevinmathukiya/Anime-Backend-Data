// Placeholder if you want to add auth / logger / rate-limit later
export const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};
