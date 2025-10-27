const info = (req, res) => {
    return res.json({
        success : "true",
        message : "API is live, theres no error",
        error : {},
        data : {}
    })
}

module.exports ={
    info
}