const LadderTeam = require('../models/LadderTeam');
const LadderFixture = require('../models/LadderFixture');
const { generateRandomPairings } = require('../utils/ladderScheduler');

// GET /api/ladder/teams?tournament=:id
exports.getLadderTeams = async (req, res) => {
  try {
    const { tournament } = req.query;
    const filter = tournament ? { tournament } : {};
    const teams = await LadderTeam.find(filter)
      .populate('team', 'name logo sport')
      .sort({ rank: 1 });
    res.json({ success: true, data: teams });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/ladder/fixtures?tournament=:id
exports.getFixtures = async (req, res) => {
  try {
    const { tournament, status } = req.query;
    const filter = {};
    if (tournament) filter.tournament = tournament;
    if (status) filter.status = status;

    const fixtures = await LadderFixture.find(filter)
      .populate('team1', 'name logo')
      .populate('team2', 'name logo')
      .populate('facility', 'name location')
      .sort({ scheduledDate: 1 });

    res.json({ success: true, data: fixtures });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/ladder/schedule-manual
exports.scheduleManual = async (req, res) => {
  try {
    const { tournament, team1, team2, facility, scheduledDate, scheduledTime } = req.body;

    if (!team1 || !team2) {
      return res.status(400).json({ success: false, message: 'Both teams are required.' });
    }
    if (team1 === team2) {
      return res.status(400).json({ success: false, message: 'A team cannot play against itself.' });
    }

    // Check for duplicate active match between these two teams
    const existing = await LadderFixture.findOne({
      tournament,
      status: { $in: ['scheduled', 'ongoing'] },
      $or: [
        { team1, team2 },
        { team1: team2, team2: team1 },
      ],
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'These teams already have an active scheduled match.',
      });
    }

    const fixture = await LadderFixture.create({
      tournament,
      team1,
      team2,
      facility,
      scheduledDate,
      scheduledTime,
      generatedBy: 'manual',
      status: 'scheduled',
    });

    const populated = await fixture.populate([
      { path: 'team1', select: 'name logo' },
      { path: 'team2', select: 'name logo' },
      { path: 'facility', select: 'name location' },
    ]);

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// POST /api/ladder/generate-random
exports.generateRandom = async (req, res) => {
  try {
    const { tournament } = req.body;

    const ladderTeams = await LadderTeam.find({ tournament }).populate('team', 'name logo');
    if (ladderTeams.length < 2) {
      return res.status(400).json({ success: false, message: 'Need at least 2 teams on the ladder.' });
    }

    const activeFixtures = await LadderFixture.find({
      tournament,
      status: { $in: ['scheduled', 'ongoing'] },
    });

    const pairs = generateRandomPairings(ladderTeams, activeFixtures);

    if (pairs.length === 0) {
      return res.status(409).json({
        success: false,
        message: 'No valid new pairings could be generated — all teams may already have active matches.',
      });
    }

    const today = new Date();
    const fixturesToCreate = pairs.map((p, idx) => ({
      tournament,
      team1: p.team1,
      team2: p.team2,
      scheduledDate: new Date(today.getTime() + idx * 86400000), // stagger by day
      scheduledTime: '16:00',
      generatedBy: 'random',
      status: 'scheduled',
    }));

    const created = await LadderFixture.insertMany(fixturesToCreate);
    const ids = created.map(f => f._id);

    const populated = await LadderFixture.find({ _id: { $in: ids } })
      .populate('team1', 'name logo')
      .populate('team2', 'name logo')
      .populate('facility', 'name location');

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/ladder/result/:fixtureId
exports.updateResult = async (req, res) => {
  try {
    const { fixtureId } = req.params;
    const { team1Score, team2Score } = req.body;

    const fixture = await LadderFixture.findById(fixtureId);
    if (!fixture) return res.status(404).json({ success: false, message: 'Fixture not found.' });

    if (team1Score === team2Score) {
      return res.status(400).json({ success: false, message: 'Ladder matches cannot end in a draw — there must be a winner.' });
    }

    const winner = team1Score > team2Score ? fixture.team1 : fixture.team2;
    const loser = team1Score > team2Score ? fixture.team2 : fixture.team1;

    fixture.result = { team1Score, team2Score, winner };
    fixture.status = 'completed';
    await fixture.save();

    // Update ladder standings: winner moves up if they were lower-ranked challenger
    const winnerLadder = await LadderTeam.findOne({ tournament: fixture.tournament, team: winner });
    const loserLadder = await LadderTeam.findOne({ tournament: fixture.tournament, team: loser });

    if (winnerLadder && loserLadder) {
      winnerLadder.wins += 1;
      winnerLadder.matchesPlayed += 1;
      loserLadder.losses += 1;
      loserLadder.matchesPlayed += 1;

      // Classic ladder rule: if a lower-ranked team beats a higher-ranked one, they swap ranks
      if (winnerLadder.rank > loserLadder.rank) {
        const tempRank = winnerLadder.rank;
        winnerLadder.rank = loserLadder.rank;
        loserLadder.rank = tempRank;
      }

      await winnerLadder.save();
      await loserLadder.save();
    }

    res.json({ success: true, data: fixture });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/ladder/fixture/:fixtureId
exports.deleteFixture = async (req, res) => {
  try {
    const { fixtureId } = req.params;
    const deleted = await LadderFixture.findByIdAndDelete(fixtureId);
    if (!deleted) return res.status(404).json({ success: false, message: 'Fixture not found.' });
    res.json({ success: true, message: 'Fixture deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/ladder/fixture/:fixtureId  (edit date/time/venue/teams before completion)
exports.updateFixture = async (req, res) => {
  try {
    const { fixtureId } = req.params;
    const updates = req.body;

    if (updates.team1 && updates.team2 && updates.team1 === updates.team2) {
      return res.status(400).json({ success: false, message: 'A team cannot play against itself.' });
    }

    const fixture = await LadderFixture.findByIdAndUpdate(fixtureId, updates, {
      new: true,
      runValidators: true,
    })
      .populate('team1', 'name logo')
      .populate('team2', 'name logo')
      .populate('facility', 'name location');

    if (!fixture) return res.status(404).json({ success: false, message: 'Fixture not found.' });
    res.json({ success: true, data: fixture });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
