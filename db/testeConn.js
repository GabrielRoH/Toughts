const { Sequelize } = require('sequelize')

//user8671
//25367818
const sequelize = new Sequelize('FTAE', 'sa', 'Brooklin76', {
    host: '192.168.45.116',
    port: '1433',
    //host: 'loadingcode-fs.ddns.net',
    dialect: 'mysql',
})

try {
    sequelize.authenticate()
    console.log('Conectamos com o Sequelize!')
} catch (error) {
    console.error('Não foi possível conectar:', error)
}

//module.exports = sequelize