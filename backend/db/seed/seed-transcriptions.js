db = db.getSiblingDB("voiceowl");

db.transcriptions.insertMany([
  {
    audioUrl: "https://example.com/a.mp3",
    transcription: "sample",
    createdAt: new Date()
  }
]);

print("Sample seed data inserted");
