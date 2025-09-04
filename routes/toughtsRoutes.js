const express = require('express')
const router = express.Router()
const ToughtController = require('../controllers/ToughtController')

/* Importanado middleware que verifica se usuário, está logado, e o redericiona ao login,
caso não esteja, para a proteção do sistema. (helper) */

const checkAuth = require('../helpers/auth').checkAuth

router.get('/add', checkAuth, ToughtController.createTought)
router.post('/add', checkAuth, ToughtController.createToughtSave)
router.get('/edit/:id', checkAuth, ToughtController.updateTought)
router.post('/edit', checkAuth, ToughtController.updateToughtSave)
router.get('/dashboard', checkAuth, ToughtController.dashboard)
router.post('/remove', checkAuth, ToughtController.removeTought)
router.get('/', ToughtController.showToughts)


module.exports = router
