function corsHeaders() {
    return {
        // "Access-Control-Allow-Origin": process.env.S3_FRONTEND_URL,
        "Access-Control-Allow-Origin": "*", // TODO
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
        "Access-Control-Allow-Methods": "OPTIONS, POST",
        "Content-Type": "application/json",
    };
}

function formatResponse(statusCode, body) {
    return {
        statusCode,
        headers: corsHeaders(),
        body: JSON.stringify(body),
    };
}

module.exports = {
    formatResponse
}