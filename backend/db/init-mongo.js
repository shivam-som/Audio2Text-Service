db = db.getSiblingDB("voiceowl");

db.createCollection("transcriptions");

print("MongoDB Initialized for VoiceOwl");
