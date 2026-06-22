const express = require('express');
const router = express.Router();
const ladderController = require('../controllers/ladderController');

router.get('/teams', ladderController.getLadderTeams);
router.get('/fixtures', ladderController.getFixtures);

router.post('/schedule-manual', ladderController.scheduleManual);
router.post('/generate-random', ladderController.generateRandom);

router.put('/result/:fixtureId', ladderController.updateResult);
router.put('/fixture/:fixtureId', ladderController.updateFixture);

router.delete('/fixture/:fixtureId', ladderController.deleteFixture);

module.exports = router;
