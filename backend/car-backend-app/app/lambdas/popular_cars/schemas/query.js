const { z } = require("zod");

const categorySchema = z.enum(["ECONOMY", "COMFORT", "BUSINESS", "PREMIUM", "CROSSOVER", "MINIVAN", "ELECTRIC", ""]);

module.exports = {
    categorySchema,
};