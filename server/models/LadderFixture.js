const mongoose = require('mongoose');

const ladderFixtureSchema = new mongoose.Schema(
  {
    tournament: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tournament',
      required: true,
    },
    team1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true,
    },
    team2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true,
    },
    facility: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Facility',
    },
    scheduledDate: { type: Date, required: true },
    scheduledTime: { type: String, required: true },
    status: {
      type: String,
      enum: ['scheduled', 'ongoing', 'completed', 'cancelled'],
      default: 'scheduled',
    },
    generatedBy: {
      type: String,
      enum: ['manual', 'random'],
      default: 'manual',
    },
    result: {
      team1Score: { type: Number, default: null },
      team2Score: { type: Number, default: null },
      winner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', default: null },
    },
  },
  { timestamps: true }
);

// Prevent a team from playing itself
ladderFixtureSchema.pre('validate', function (next) {
  if (this.team1?.toString() === this.team2?.toString()) {
    return next(new Error('A team cannot be scheduled against itself.'));
  }
  next();
});

module.exports = mongoose.model('LadderFixture', ladderFixtureSchema);
