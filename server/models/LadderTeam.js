const mongoose = require('mongoose');

const ladderTeamSchema = new mongoose.Schema(
  {
    tournament: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tournament',
      required: true,
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true,
    },
    rank: {
      type: Number,
      required: true,
    },
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
    matchesPlayed: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['active', 'challenging', 'defending', 'inactive'],
      default: 'active',
    },
  },
  { timestamps: true }
);

ladderTeamSchema.index({ tournament: 1, rank: 1 }, { unique: true });

module.exports = mongoose.model('LadderTeam', ladderTeamSchema);
