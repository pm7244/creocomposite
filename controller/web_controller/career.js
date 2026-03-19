const connection = require("../../connection");



const getAllCareer = async (req, res) => {
    try {
        
        const [career] = await connection.query(`select * from web_career where status=1`)
         const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
        const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`); 

        if (career.length > 0) {
            res.status(200).json({
                career: career,
                    addresss: addresss.length > 0 ? addresss : null,
                      store_setting: store_setting.length > 0 ? store_setting[0] : null,
            })
        } else {
            res.status(404).json({
                message: "Record Not Found"
            })
        }
    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }
}

module.exports = {
    getAllCareer
}